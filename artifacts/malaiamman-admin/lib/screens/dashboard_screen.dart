import 'package:flutter/material.dart';
import '../services/api_service.dart';

class DashboardScreen extends StatefulWidget {
  final ApiService api;
  final void Function(int)? onTabChange;
  const DashboardScreen({super.key, required this.api, this.onTabChange});
  @override
  State<DashboardScreen> createState() => _DashboardScreenState();
}

class _DashboardScreenState extends State<DashboardScreen> {
  int _products = 0, _orders = 0, _enquiries = 0, _pendingOrders = 0;
  bool _loading = true;

  @override
  void initState() {
    super.initState();
    _load();
  }

  Future<void> _load() async {
    try {
      final results = await Future.wait([
        widget.api.getProducts(),
        widget.api.getOrders(),
        widget.api.getEnquiries(),
      ]);
      setState(() {
        _products = results[0].length;
        _orders = results[1].length;
        _pendingOrders = results[1].where((o) => o['status'] == 'pending').length;
        _enquiries = results[2].length;
        _loading = false;
      });
    } catch (_) {
      setState(() => _loading = false);
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: const Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text('🪔 Malaiamman Admin'),
            Text('Good to see you', style: TextStyle(fontSize: 12, color: Color(0xFF9B8B00))),
          ],
        ),
        actions: [
          IconButton(
            icon: const Icon(Icons.refresh),
            onPressed: () { setState(() => _loading = true); _load(); },
          ),
        ],
      ),
      body: _loading
          ? const Center(child: CircularProgressIndicator(color: Color(0xFFFF6B00)))
          : RefreshIndicator(
              color: const Color(0xFFFF6B00),
              onRefresh: _load,
              child: SingleChildScrollView(
                physics: const AlwaysScrollableScrollPhysics(),
                padding: const EdgeInsets.all(16),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    const Text('Overview',
                      style: TextStyle(fontSize: 18, fontWeight: FontWeight.bold, color: Color(0xFFFFB800))),
                    const SizedBox(height: 12),
                    GridView.count(
                      crossAxisCount: 2,
                      shrinkWrap: true,
                      physics: const NeverScrollableScrollPhysics(),
                      crossAxisSpacing: 12,
                      mainAxisSpacing: 12,
                      childAspectRatio: 1.4,
                      children: [
                        _statCard('Products', _products, Icons.inventory_2, const Color(0xFFFF6B00)),
                        _statCard('Orders', _orders, Icons.shopping_cart, const Color(0xFF4CAF50)),
                        _statCard('Pending', _pendingOrders, Icons.pending_actions, const Color(0xFFFFB800)),
                        _statCard('Enquiries', _enquiries, Icons.support_agent, const Color(0xFF2196F3)),
                      ],
                    ),
                    if (_pendingOrders > 0) ...[
                      const SizedBox(height: 24),
                      Container(
                        padding: const EdgeInsets.all(16),
                        decoration: BoxDecoration(
                          color: const Color(0xFFFFB800).withValues(alpha: 0.1),
                          borderRadius: BorderRadius.circular(16),
                          border: Border.all(color: const Color(0xFFFFB800).withValues(alpha: 0.3)),
                        ),
                        child: Row(
                          children: [
                            const Text('⚡', style: TextStyle(fontSize: 28)),
                            const SizedBox(width: 12),
                            Expanded(
                              child: Column(
                                crossAxisAlignment: CrossAxisAlignment.start,
                                children: [
                                  Text('$_pendingOrders pending order${_pendingOrders > 1 ? "s" : ""} need attention',
                                    style: const TextStyle(color: Color(0xFFFFB800), fontWeight: FontWeight.bold)),
                                  const Text('Go to Orders tab to process them',
                                    style: TextStyle(color: Color(0xFF9B8B00), fontSize: 12)),
                                ],
                              ),
                            ),
                          ],
                        ),
                      ),
                    ],
                    const SizedBox(height: 24),
                    const Text('Quick Actions',
                      style: TextStyle(fontSize: 18, fontWeight: FontWeight.bold, color: Color(0xFFFFB800))),
                    const SizedBox(height: 12),
                    _quickAction(context, '➕ Add New Product', 'List a product in the store', 1),
                    const SizedBox(height: 8),
                    _quickAction(context, '📦 View All Orders', 'Manage and update order statuses', 2),
                    const SizedBox(height: 8),
                    _quickAction(context, '🤝 Check Enquiries', 'Respond to partnership requests', 3),
                  ],
                ),
              ),
            ),
    );
  }

  Widget _statCard(String label, int count, IconData icon, Color color) {
    return Card(
      child: Padding(
        padding: const EdgeInsets.all(16),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          mainAxisAlignment: MainAxisAlignment.spaceBetween,
          children: [
            Icon(icon, color: color, size: 28),
            Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(count.toString(),
                  style: TextStyle(fontSize: 28, fontWeight: FontWeight.bold, color: color)),
                Text(label, style: const TextStyle(color: Color(0xFF9B8B00), fontSize: 12)),
              ],
            ),
          ],
        ),
      ),
    );
  }

  Widget _quickAction(BuildContext context, String title, String subtitle, int tabIdx) {
    return Card(
      child: ListTile(
        title: Text(title, style: const TextStyle(color: Colors.white, fontWeight: FontWeight.w600)),
        subtitle: Text(subtitle, style: const TextStyle(color: Color(0xFF6B5B00), fontSize: 12)),
        trailing: const Icon(Icons.arrow_forward_ios, size: 14, color: Color(0xFFFF6B00)),
        onTap: () => widget.onTabChange?.call(tabIdx),
      ),
    );
  }
}
