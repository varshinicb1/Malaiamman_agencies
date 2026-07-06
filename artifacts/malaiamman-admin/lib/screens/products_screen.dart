import 'package:flutter/material.dart';
import '../services/api_service.dart';

class ProductsScreen extends StatefulWidget {
  final ApiService api;
  const ProductsScreen({super.key, required this.api});
  @override
  State<ProductsScreen> createState() => _ProductsScreenState();
}

class _ProductsScreenState extends State<ProductsScreen> {
  List<dynamic> _products = [];
  bool _loading = true;
  String _search = '';

  @override
  void initState() { super.initState(); _load(); }

  Future<void> _load() async {
    try {
      final data = await widget.api.getProducts();
      setState(() { _products = data; _loading = false; });
    } catch (_) { setState(() => _loading = false); }
  }

  Future<void> _delete(int id, String name) async {
    final ok = await showDialog<bool>(context: context, builder: (_) => AlertDialog(
      backgroundColor: const Color(0xFF1A1200),
      title: const Text('Delete Product', style: TextStyle(color: Color(0xFFFFB800))),
      content: Text('Delete "$name"? This cannot be undone.', style: const TextStyle(color: Colors.white70)),
      actions: [
        TextButton(onPressed: () => Navigator.pop(context, false), child: const Text('Cancel')),
        ElevatedButton(
          style: ElevatedButton.styleFrom(backgroundColor: Colors.red),
          onPressed: () => Navigator.pop(context, true),
          child: const Text('Delete'),
        ),
      ],
    ));
    if (ok == true) {
      await widget.api.deleteProduct(id);
      _load();
    }
  }

  @override
  Widget build(BuildContext context) {
    final filtered = _products.where((p) =>
      (p['name'] as String).toLowerCase().contains(_search.toLowerCase()) ||
      (p['category'] as String? ?? '').toLowerCase().contains(_search.toLowerCase())
    ).toList();

    return Scaffold(
      appBar: AppBar(
        title: const Text('Products'),
        actions: [
          IconButton(icon: const Icon(Icons.refresh), onPressed: () { setState(() => _loading = true); _load(); }),
        ],
      ),
      floatingActionButton: FloatingActionButton.extended(
        onPressed: () async {
          await Navigator.push(context, MaterialPageRoute(builder: (_) => ProductFormScreen(api: widget.api)));
          _load();
        },
        icon: const Icon(Icons.add),
        label: const Text('Add Product'),
      ),
      body: Column(
        children: [
          Padding(
            padding: const EdgeInsets.fromLTRB(16, 12, 16, 4),
            child: TextField(
              onChanged: (v) => setState(() => _search = v),
              decoration: const InputDecoration(
                hintText: 'Search products...',
                prefixIcon: Icon(Icons.search, color: Color(0xFFFF6B00)),
              ),
              style: const TextStyle(color: Colors.white),
            ),
          ),
          Expanded(
            child: _loading
                ? const Center(child: CircularProgressIndicator(color: Color(0xFFFF6B00)))
                : filtered.isEmpty
                    ? const Center(child: Text('No products yet.\nTap + to add your first product.', textAlign: TextAlign.center, style: TextStyle(color: Color(0xFF6B5B00))))
                    : RefreshIndicator(
                        color: const Color(0xFFFF6B00),
                        onRefresh: _load,
                        child: ListView.builder(
                          padding: const EdgeInsets.fromLTRB(16, 8, 16, 100),
                          itemCount: filtered.length,
                          itemBuilder: (_, i) => _productCard(filtered[i]),
                        ),
                      ),
          ),
        ],
      ),
    );
  }

  Widget _productCard(Map<String, dynamic> p) {
    final active = p['isActive'] as bool? ?? true;
    final featured = p['isFeatured'] as bool? ?? false;
    return Card(
      margin: const EdgeInsets.only(bottom: 10),
      child: ListTile(
        contentPadding: const EdgeInsets.symmetric(horizontal: 16, vertical: 8),
        leading: Container(
          width: 48, height: 48,
          decoration: BoxDecoration(
            color: const Color(0xFF2A2000),
            borderRadius: BorderRadius.circular(12),
          ),
          child: Center(
            child: (p['imageUrl'] as String?)?.isNotEmpty == true
                ? ClipRRect(borderRadius: BorderRadius.circular(12),
                    child: Image.network(p['imageUrl']!, fit: BoxFit.cover, width: 48, height: 48,
                        errorBuilder: (_, __, ___) => const Text('🪔', style: TextStyle(fontSize: 20))))
                : const Text('🪔', style: TextStyle(fontSize: 22)),
          ),
        ),
        title: Row(children: [
          Expanded(child: Text(p['name'] as String,
              style: const TextStyle(color: Colors.white, fontWeight: FontWeight.bold))),
          if (featured) const _Chip('HOT', Color(0xFFFF6B00)),
          if (!active) const _Chip('OFF', Colors.grey),
        ]),
        subtitle: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text('${p['category']} · ${p['brand'] ?? ''}',
                style: const TextStyle(color: Color(0xFF9B8B00), fontSize: 12)),
            Row(children: [
              Text('₹${p['price']}/${p['unit']}',
                  style: const TextStyle(color: Color(0xFFFF6B00), fontWeight: FontWeight.bold)),
              if (p['mrp'] != null) ...[
                const SizedBox(width: 6),
                Text('₹${p['mrp']}', style: const TextStyle(
                    color: Color(0xFF6B5B00), fontSize: 11, decoration: TextDecoration.lineThrough)),
              ],
              const Spacer(),
              Text('Stock: ${p['stockQty']}',
                  style: const TextStyle(color: Color(0xFF9B8B00), fontSize: 11)),
            ]),
          ],
        ),
        trailing: PopupMenuButton<String>(
          color: const Color(0xFF1A1200),
          icon: const Icon(Icons.more_vert, color: Color(0xFF9B8B00)),
          onSelected: (val) async {
            if (val == 'edit') {
              await Navigator.push(context, MaterialPageRoute(
                builder: (_) => ProductFormScreen(api: widget.api, product: p)));
              _load();
            } else if (val == 'delete') {
              await _delete(p['id'] as int, p['name'] as String);
            } else if (val == 'toggle') {
              await widget.api.updateProduct(p['id'] as int, {'isActive': !active});
              _load();
            } else if (val == 'feature') {
              await widget.api.updateProduct(p['id'] as int, {'isFeatured': !featured});
              _load();
            }
          },
          itemBuilder: (_) => [
            const PopupMenuItem(value: 'edit', child: Text('✏️  Edit', style: TextStyle(color: Colors.white))),
            PopupMenuItem(value: 'toggle', child: Text(active ? '🔴  Deactivate' : '🟢  Activate', style: const TextStyle(color: Colors.white))),
            PopupMenuItem(value: 'feature', child: Text(featured ? '⭐  Unfeature' : '⭐  Mark as Featured', style: const TextStyle(color: Colors.white))),
            const PopupMenuItem(value: 'delete', child: Text('🗑️  Delete', style: TextStyle(color: Colors.redAccent))),
          ],
        ),
      ),
    );
  }
}

class _Chip extends StatelessWidget {
  final String label;
  final Color color;
  const _Chip(this.label, this.color);
  @override
  Widget build(BuildContext context) => Container(
    margin: const EdgeInsets.only(left: 4),
    padding: const EdgeInsets.symmetric(horizontal: 6, vertical: 2),
    decoration: BoxDecoration(color: color.withValues(alpha: 0.2), borderRadius: BorderRadius.circular(6)),
    child: Text(label, style: TextStyle(color: color, fontSize: 9, fontWeight: FontWeight.bold)),
  );
}

class ProductFormScreen extends StatefulWidget {
  final ApiService api;
  final Map<String, dynamic>? product;
  const ProductFormScreen({super.key, required this.api, this.product});
  @override
  State<ProductFormScreen> createState() => _ProductFormScreenState();
}

class _ProductFormScreenState extends State<ProductFormScreen> {
  final _formKey = GlobalKey<FormState>();
  late final TextEditingController _name, _desc, _price, _mrp, _unit, _stock, _brand, _sku, _imageUrl;
  String _category = 'General';
  bool _isActive = true, _isFeatured = false, _saving = false;

  final _categories = ['General', 'Agarbathi', 'Dhoop', 'Perfumes', 'Chandan', 'Camphor', 'Havan', 'Puja Items', 'Oil'];

  @override
  void initState() {
    super.initState();
    final p = widget.product;
    _name     = TextEditingController(text: p?['name'] as String? ?? '');
    _desc     = TextEditingController(text: p?['description'] as String? ?? '');
    _price    = TextEditingController(text: p != null ? p['price'].toString() : '');
    _mrp      = TextEditingController(text: p?['mrp'] != null ? p!['mrp'].toString() : '');
    _unit     = TextEditingController(text: p?['unit'] as String? ?? 'piece');
    _stock    = TextEditingController(text: p != null ? p['stockQty'].toString() : '0');
    _brand    = TextEditingController(text: p?['brand'] as String? ?? '');
    _sku      = TextEditingController(text: p?['sku'] as String? ?? '');
    _imageUrl = TextEditingController(text: p?['imageUrl'] as String? ?? '');
    _category = p?['category'] as String? ?? 'General';
    _isActive   = p?['isActive'] as bool? ?? true;
    _isFeatured = p?['isFeatured'] as bool? ?? false;
  }

  @override
  void dispose() {
    for (final c in [_name, _desc, _price, _mrp, _unit, _stock, _brand, _sku, _imageUrl]) c.dispose();
    super.dispose();
  }

  Future<void> _save() async {
    if (!_formKey.currentState!.validate()) return;
    setState(() => _saving = true);
    final data = {
      'name': _name.text.trim(),
      'description': _desc.text.trim(),
      'price': double.parse(_price.text.trim()),
      if (_mrp.text.isNotEmpty) 'mrp': double.parse(_mrp.text.trim()),
      'category': _category,
      'unit': _unit.text.trim(),
      'stockQty': int.parse(_stock.text.trim()),
      'brand': _brand.text.trim(),
      'sku': _sku.text.trim(),
      'imageUrl': _imageUrl.text.trim(),
      'isActive': _isActive,
      'isFeatured': _isFeatured,
    };
    try {
      if (widget.product != null) {
        await widget.api.updateProduct(widget.product!['id'] as int, data);
      } else {
        await widget.api.createProduct(data);
      }
      if (!mounted) return;
      Navigator.pop(context);
    } catch (e) {
      setState(() => _saving = false);
      ScaffoldMessenger.of(context).showSnackBar(SnackBar(content: Text('Error: $e'), backgroundColor: Colors.redAccent));
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: Text(widget.product != null ? 'Edit Product' : 'Add Product')),
      body: Form(
        key: _formKey,
        child: SingleChildScrollView(
          padding: const EdgeInsets.all(16),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.stretch,
            children: [
              _field(_name, 'Product Name *', validator: (v) => v!.isEmpty ? 'Required' : null),
              _field(_desc, 'Description'),
              Row(children: [
                Expanded(child: _field(_price, 'Price (₹) *', num: true, validator: (v) => v!.isEmpty ? 'Required' : null)),
                const SizedBox(width: 12),
                Expanded(child: _field(_mrp, 'MRP (₹)', num: true)),
              ]),
              Row(children: [
                Expanded(child: _field(_unit, 'Unit (piece/kg/box)')),
                const SizedBox(width: 12),
                Expanded(child: _field(_stock, 'Stock Qty', num: true)),
              ]),
              _dropdown('Category', _category, _categories, (v) => setState(() => _category = v!)),
              _field(_brand, 'Brand Name'),
              _field(_sku, 'SKU / Code'),
              _field(_imageUrl, 'Image URL (optional)'),
              const SizedBox(height: 8),
              Card(
                child: Column(children: [
                  SwitchListTile(
                    value: _isActive, onChanged: (v) => setState(() => _isActive = v),
                    title: const Text('Active (visible in store)', style: TextStyle(color: Colors.white)),
                    activeColor: const Color(0xFFFF6B00),
                  ),
                  SwitchListTile(
                    value: _isFeatured, onChanged: (v) => setState(() => _isFeatured = v),
                    title: const Text('Featured (show in highlights)', style: TextStyle(color: Colors.white)),
                    activeColor: const Color(0xFFFFB800),
                  ),
                ]),
              ),
              const SizedBox(height: 20),
              ElevatedButton(
                onPressed: _saving ? null : _save,
                child: _saving
                    ? const SizedBox(height: 20, width: 20, child: CircularProgressIndicator(color: Colors.white, strokeWidth: 2))
                    : Text(widget.product != null ? 'Update Product' : 'Add Product',
                        style: const TextStyle(fontWeight: FontWeight.bold, fontSize: 16)),
              ),
              const SizedBox(height: 40),
            ],
          ),
        ),
      ),
    );
  }

  Widget _field(TextEditingController ctrl, String label, {bool num = false, String? Function(String?)? validator}) {
    return Padding(
      padding: const EdgeInsets.only(bottom: 12),
      child: TextFormField(
        controller: ctrl,
        keyboardType: num ? TextInputType.number : TextInputType.text,
        validator: validator,
        decoration: InputDecoration(labelText: label),
        style: const TextStyle(color: Colors.white),
      ),
    );
  }

  Widget _dropdown(String label, String value, List<String> items, void Function(String?) onChanged) {
    return Padding(
      padding: const EdgeInsets.only(bottom: 12),
      child: DropdownButtonFormField<String>(
        value: value,
        items: items.map((s) => DropdownMenuItem(value: s, child: Text(s, style: const TextStyle(color: Colors.white)))).toList(),
        onChanged: onChanged,
        dropdownColor: const Color(0xFF1A1200),
        decoration: InputDecoration(labelText: label),
        style: const TextStyle(color: Colors.white),
      ),
    );
  }
}
