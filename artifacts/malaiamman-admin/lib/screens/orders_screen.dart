import 'package:flutter/material.dart';
import 'package:url_launcher/url_launcher.dart';
import '../services/api_service.dart';

const _statusColors = {
  'pending':   Color(0xFFFFB800),
  'confirmed': Color(0xFF4CAF50),
  'dispatched': Color(0xFF2196F3),
  'delivered': Color(0xFFFF6B00),
};

const _statusLabels = {
  'pending':   '⏳ Pending',
  'confirmed': '✅ Confirmed',
  'dispatched':'🚚 Dispatched',
  'delivered': '🎉 Delivered',
};

class OrdersScreen extends StatefulWidget {
  final ApiService api;
  const OrdersScreen({super.key, required this.api});
  @override
  State<OrdersScreen> createState() => _OrdersScreenState();
}

class _OrdersScreenState extends State<OrdersScreen> {
  List<dynamic> _orders = [];
  bool _loading = true;
  String _filter = 'all';

  @override
  void initState() { super.initState(); _load(); }

  Future<void> _load() async {
    try {
      final data = await widget.api.getOrders();
      setState(() { _orders = data.reversed.toList(); _loading = false; });
    } catch (_) { setState(() => _loading = false); }
  }

  Future<void> _updateStatus(Map<String, dynamic> order) async {
    final statuses = ['pending', 'confirmed', 'dispatched', 'delivered'];
    final noteCtrl = TextEditingController(text: order['adminNote'] as String? ?? '');
    String selected = order['status'] as String? ?? 'pending';

    await showModalBottomSheet(
      context: context,
      backgroundColor: const Color(0xFF1A1200),
      shape: const RoundedRectangleBorder(borderRadius: BorderRadius.vertical(top: Radius.circular(20))),
      builder: (ctx) => StatefulBuilder(builder: (ctx, setS) => Padding(
        padding: EdgeInsets.fromLTRB(20, 20, 20, MediaQuery.of(ctx).viewInsets.bottom + 20),
        child: Column(
          mainAxisSize: MainAxisSize.min,
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            Text('Update Order #${order['orderRef']}',
              style: const TextStyle(color: Color(0xFFFFB800), fontWeight: FontWeight.bold, fontSize: 16)),
            const SizedBox(height: 16),
            Wrap(
              spacing: 8, runSpacing: 8,
              children: statuses.map((s) => ChoiceChip(
                label: Text(_statusLabels[s] ?? s, style: TextStyle(color: selected == s ? Colors.white : const Color(0xFF9B8B00), fontSize: 12)),
                selected: selected == s,
                onSelected: (_) => setS(() => selected = s),
                selectedColor: _statusColors[s],
                backgroundColor: const Color(0xFF2A2000),
              )).toList(),
            ),
            const SizedBox(height: 12),
            TextField(
              controller: noteCtrl,
              decoration: const InputDecoration(labelText: 'Message to customer (optional)'),
              style: const TextStyle(color: Colors.white),
            ),
            const SizedBox(height: 16),
            ElevatedButton(
              onPressed: () async {
                await widget.api.updateOrderStatus(order['id'] as int, selected, note: noteCtrl.text);
                if (ctx.mounted) Navigator.pop(ctx);
                _load();
              },
              child: const Text('Update Status', style: TextStyle(fontWeight: FontWeight.bold)),
            ),
          ],
        ),
      )),
    );
  }

  @override
  Widget build(BuildContext context) {
    final all = _filter == 'all' ? _orders : _orders.where((o) => o['status'] == _filter).toList();
    return Scaffold(
      appBar: AppBar(
        title: const Text('Orders'),
        actions: [
          IconButton(icon: const Icon(Icons.refresh), onPressed: () { setState(() => _loading = true); _load(); }),
        ],
      ),
      body: Column(
        children: [
          SingleChildScrollView(
            scrollDirection: Axis.horizontal,
            padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 8),
            child: Row(
              children: ['all', 'pending', 'confirmed', 'dispatched', 'delivered'].map((f) {
                final active = _filter == f;
                final count = f == 'all' ? _orders.length : _orders.where((o) => o['status'] == f).length;
                return Padding(
                  padding: const EdgeInsets.only(right: 8),
                  child: FilterChip(
                    label: Text('${f == 'all' ? 'All' : (_statusLabels[f] ?? f)} ($count)',
                        style: TextStyle(color: active ? Colors.white : const Color(0xFF9B8B00), fontSize: 12)),
                    selected: active,
                    onSelected: (_) => setState(() => _filter = f),
                    selectedColor: _statusColors[f] ?? const Color(0xFFFF6B00),
                    backgroundColor: const Color(0xFF2A2000),
                    showCheckmark: false,
                  ),
                );
              }).toList(),
            ),
          ),
          Expanded(
            child: _loading
                ? const Center(child: CircularProgressIndicator(color: Color(0xFFFF6B00)))
                : all.isEmpty
                    ? const Center(child: Text('No orders yet', style: TextStyle(color: Color(0xFF6B5B00))))
                    : RefreshIndicator(
                        color: const Color(0xFFFF6B00),
                        onRefresh: _load,
                        child: ListView.builder(
                          padding: const EdgeInsets.fromLTRB(16, 4, 16, 16),
                          itemCount: all.length,
                          itemBuilder: (_, i) => _orderCard(all[i]),
                        ),
                      ),
          ),
        ],
      ),
    );
  }

  Widget _orderCard(Map<String, dynamic> o) {
    final status = o['status'] as String? ?? 'pending';
    final color = _statusColors[status] ?? const Color(0xFFFF6B00);
    final items = (o['items'] as List?) ?? [];
    return Card(
      margin: const EdgeInsets.only(bottom: 12),
      child: InkWell(
        borderRadius: BorderRadius.circular(16),
        onTap: () => _updateStatus(o),
        child: Padding(
          padding: const EdgeInsets.all(14),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Row(children: [
                Expanded(child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text('#${o['orderRef']}', style: const TextStyle(color: Color(0xFF9B8B00), fontSize: 11, fontFamily: 'monospace')),
                    Text(o['customerName'] as String? ?? '', style: const TextStyle(color: Colors.white, fontWeight: FontWeight.bold, fontSize: 16)),
                    if ((o['businessName'] as String?)?.isNotEmpty == true)
                      Text(o['businessName'] as String, style: const TextStyle(color: Color(0xFF9B8B00), fontSize: 12)),
                  ],
                )),
                Column(crossAxisAlignment: CrossAxisAlignment.end, children: [
                  Text('₹${o['totalAmount']}',
                      style: const TextStyle(color: Color(0xFFFF6B00), fontWeight: FontWeight.bold, fontSize: 18)),
                  Container(
                    padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 3),
                    decoration: BoxDecoration(
                      color: color.withValues(alpha: 0.15),
                      borderRadius: BorderRadius.circular(8),
                    ),
                    child: Text(_statusLabels[status] ?? status, style: TextStyle(color: color, fontSize: 11, fontWeight: FontWeight.bold)),
                  ),
                ]),
              ]),
              const SizedBox(height: 8),
              ...items.take(3).map((item) => Padding(
                padding: const EdgeInsets.only(bottom: 2),
                child: Text('• ${item['productName']} × ${item['qty']} ${item['unit']}',
                    style: const TextStyle(color: Color(0xFF9B8B00), fontSize: 12)),
              )),
              if (items.length > 3)
                Text('+ ${items.length - 3} more items', style: const TextStyle(color: Color(0xFF6B5B00), fontSize: 11)),
              const SizedBox(height: 10),
              Row(children: [
                Expanded(child: OutlinedButton.icon(
                  icon: const Icon(Icons.phone, size: 14),
                  label: Text('Call ${o['phone']}', style: const TextStyle(fontSize: 12)),
                  style: OutlinedButton.styleFrom(
                    foregroundColor: const Color(0xFF4CAF50),
                    side: const BorderSide(color: Color(0xFF4CAF50), width: 0.5),
                    padding: const EdgeInsets.symmetric(vertical: 8),
                    shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(10)),
                  ),
                  onPressed: () => launchUrl(Uri.parse('tel:${o['phone']}')),
                )),
                const SizedBox(width: 8),
                Expanded(child: OutlinedButton.icon(
                  icon: const Icon(Icons.edit, size: 14),
                  label: const Text('Update', style: TextStyle(fontSize: 12)),
                  style: OutlinedButton.styleFrom(
                    foregroundColor: const Color(0xFFFFB800),
                    side: const BorderSide(color: Color(0xFFFFB800), width: 0.5),
                    padding: const EdgeInsets.symmetric(vertical: 8),
                    shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(10)),
                  ),
                  onPressed: () => _updateStatus(o),
                )),
              ]),
              if ((o['adminNote'] as String?)?.isNotEmpty == true) ...[
                const SizedBox(height: 8),
                Container(
                  padding: const EdgeInsets.all(8),
                  decoration: BoxDecoration(
                    color: const Color(0xFFFFB800).withValues(alpha: 0.08),
                    borderRadius: BorderRadius.circular(8),
                  ),
                  child: Text('📝 ${o['adminNote']}', style: const TextStyle(color: Color(0xFF9B8B00), fontSize: 11)),
                ),
              ],
            ],
          ),
        ),
      ),
    );
  }
}
