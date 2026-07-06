import 'package:flutter/material.dart';
import 'package:url_launcher/url_launcher.dart';
import '../services/api_service.dart';

const _eStatusLabels = {
  'new':       '🔔 New',
  'contacted': '📞 Contacted',
  'converted': '🤝 Converted',
};

const _eStatusColors = {
  'new':       Color(0xFFFFB800),
  'contacted': Color(0xFF2196F3),
  'converted': Color(0xFF4CAF50),
};

class EnquiriesScreen extends StatefulWidget {
  final ApiService api;
  const EnquiriesScreen({super.key, required this.api});
  @override
  State<EnquiriesScreen> createState() => _EnquiriesScreenState();
}

class _EnquiriesScreenState extends State<EnquiriesScreen> {
  List<dynamic> _enquiries = [];
  bool _loading = true;
  String _filter = 'all';

  @override
  void initState() { super.initState(); _load(); }

  Future<void> _load() async {
    try {
      final data = await widget.api.getEnquiries();
      setState(() { _enquiries = data.reversed.toList(); _loading = false; });
    } catch (_) { setState(() => _loading = false); }
  }

  Future<void> _updateStatus(Map<String, dynamic> enq) async {
    final noteCtrl = TextEditingController(text: enq['adminNote'] as String? ?? '');
    String selected = enq['status'] as String? ?? 'new';

    await showModalBottomSheet(
      context: context,
      backgroundColor: const Color(0xFF1A1200),
      shape: const RoundedRectangleBorder(borderRadius: BorderRadius.vertical(top: Radius.circular(20))),
      builder: (ctx) => StatefulBuilder(builder: (ctx, setS) => Padding(
        padding: EdgeInsets.fromLTRB(20, 20, 20, MediaQuery.of(ctx).viewInsets.bottom + 20),
        child: Column(mainAxisSize: MainAxisSize.min, crossAxisAlignment: CrossAxisAlignment.stretch, children: [
          Text('Update Enquiry — ${enq['name']}',
              style: const TextStyle(color: Color(0xFFFFB800), fontWeight: FontWeight.bold, fontSize: 16)),
          const SizedBox(height: 16),
          Wrap(
            spacing: 8, runSpacing: 8,
            children: ['new', 'contacted', 'converted'].map((s) => ChoiceChip(
              label: Text(_eStatusLabels[s] ?? s, style: TextStyle(color: selected == s ? Colors.white : const Color(0xFF9B8B00), fontSize: 12)),
              selected: selected == s,
              onSelected: (_) => setS(() => selected = s),
              selectedColor: _eStatusColors[s],
              backgroundColor: const Color(0xFF2A2000),
            )).toList(),
          ),
          const SizedBox(height: 12),
          TextField(
            controller: noteCtrl,
            decoration: const InputDecoration(labelText: 'Note / response to customer (optional)'),
            style: const TextStyle(color: Colors.white),
          ),
          const SizedBox(height: 16),
          ElevatedButton(
            onPressed: () async {
              await widget.api.updateEnquiryStatus(enq['id'] as int, selected, note: noteCtrl.text);
              if (ctx.mounted) Navigator.pop(ctx);
              _load();
            },
            child: const Text('Update', style: TextStyle(fontWeight: FontWeight.bold)),
          ),
        ]),
      )),
    );
  }

  @override
  Widget build(BuildContext context) {
    final all = _filter == 'all' ? _enquiries : _enquiries.where((e) => e['status'] == _filter).toList();
    return Scaffold(
      appBar: AppBar(
        title: const Text('Enquiries'),
        actions: [
          IconButton(icon: const Icon(Icons.refresh), onPressed: () { setState(() => _loading = true); _load(); }),
        ],
      ),
      body: Column(children: [
        SingleChildScrollView(
          scrollDirection: Axis.horizontal,
          padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 8),
          child: Row(
            children: ['all', 'new', 'contacted', 'converted'].map((f) {
              final active = _filter == f;
              final count = f == 'all' ? _enquiries.length : _enquiries.where((e) => e['status'] == f).length;
              return Padding(
                padding: const EdgeInsets.only(right: 8),
                child: FilterChip(
                  label: Text('${f == 'all' ? '📋 All' : (_eStatusLabels[f] ?? f)} ($count)',
                      style: TextStyle(color: active ? Colors.white : const Color(0xFF9B8B00), fontSize: 12)),
                  selected: active,
                  onSelected: (_) => setState(() => _filter = f),
                  selectedColor: _eStatusColors[f] ?? const Color(0xFFFF6B00),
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
                  ? const Center(child: Text('No enquiries yet', style: TextStyle(color: Color(0xFF6B5B00))))
                  : RefreshIndicator(
                      color: const Color(0xFFFF6B00),
                      onRefresh: _load,
                      child: ListView.builder(
                        padding: const EdgeInsets.fromLTRB(16, 4, 16, 16),
                        itemCount: all.length,
                        itemBuilder: (_, i) => _card(all[i]),
                      ),
                    ),
        ),
      ]),
    );
  }

  Widget _card(Map<String, dynamic> e) {
    final status = e['status'] as String? ?? 'new';
    final color  = _eStatusColors[status] ?? const Color(0xFFFFB800);
    return Card(
      margin: const EdgeInsets.only(bottom: 12),
      child: InkWell(
        borderRadius: BorderRadius.circular(16),
        onTap: () => _updateStatus(e),
        child: Padding(
          padding: const EdgeInsets.all(14),
          child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
            Row(children: [
              Expanded(child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                Text(e['name'] as String? ?? '',
                    style: const TextStyle(color: Colors.white, fontWeight: FontWeight.bold, fontSize: 16)),
                if ((e['businessName'] as String?)?.isNotEmpty == true)
                  Text(e['businessName'] as String, style: const TextStyle(color: Color(0xFF9B8B00), fontSize: 12)),
              ])),
              Container(
                padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 3),
                decoration: BoxDecoration(
                  color: color.withValues(alpha: 0.15),
                  borderRadius: BorderRadius.circular(8),
                ),
                child: Text(_eStatusLabels[status] ?? status,
                    style: TextStyle(color: color, fontSize: 11, fontWeight: FontWeight.bold)),
              ),
            ]),
            const SizedBox(height: 6),
            if ((e['message'] as String?)?.isNotEmpty == true)
              Text(e['message'] as String,
                  maxLines: 3, overflow: TextOverflow.ellipsis,
                  style: const TextStyle(color: Color(0xFF9B8B00), fontSize: 13)),
            const SizedBox(height: 10),
            Row(children: [
              Expanded(child: OutlinedButton.icon(
                icon: const Icon(Icons.whatsapp, size: 14, color: Color(0xFF25D366)),
                label: const Text('WhatsApp', style: TextStyle(fontSize: 12, color: Color(0xFF25D366))),
                style: OutlinedButton.styleFrom(
                  side: const BorderSide(color: Color(0xFF25D366), width: 0.5),
                  padding: const EdgeInsets.symmetric(vertical: 8),
                  shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(10)),
                ),
                onPressed: () => launchUrl(Uri.parse('https://wa.me/${e['phone']}?text=Hello+${Uri.encodeComponent(e['name'] as String? ?? '')}%2C+this+is+Malaiamman+Agencies+regarding+your+enquiry.')),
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
                onPressed: () => _updateStatus(e),
              )),
            ]),
          ]),
        ),
      ),
    );
  }
}
