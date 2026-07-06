import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:shared_preferences/shared_preferences.dart';
import 'package:url_launcher/url_launcher.dart';

class SettingsScreen extends StatefulWidget {
  final String currentUrl;
  const SettingsScreen({super.key, required this.currentUrl});
  @override
  State<SettingsScreen> createState() => _SettingsScreenState();
}

class _SettingsScreenState extends State<SettingsScreen> {
  late final TextEditingController _urlCtrl;
  bool _saved = false;

  @override
  void initState() {
    super.initState();
    _urlCtrl = TextEditingController(text: widget.currentUrl);
  }

  @override
  void dispose() { _urlCtrl.dispose(); super.dispose(); }

  Future<void> _saveUrl() async {
    final prefs = await SharedPreferences.getInstance();
    await prefs.setString('api_url', _urlCtrl.text.trim());
    setState(() => _saved = true);
    Future.delayed(const Duration(seconds: 2), () { if (mounted) setState(() => _saved = false); });
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Settings')),
      body: SingleChildScrollView(
        padding: const EdgeInsets.all(16),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            const _SectionHeader('Server Configuration'),
            Card(
              child: Padding(
                padding: const EdgeInsets.all(16),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.stretch,
                  children: [
                    TextField(
                      controller: _urlCtrl,
                      decoration: const InputDecoration(
                        labelText: 'API Server URL',
                        hintText: 'https://your-app.replit.app/api',
                        prefixIcon: Icon(Icons.link, color: Color(0xFFFF6B00)),
                      ),
                      style: const TextStyle(color: Colors.white),
                    ),
                    const SizedBox(height: 12),
                    ElevatedButton(
                      onPressed: _saveUrl,
                      child: Text(_saved ? '✅ Saved!' : 'Save API URL',
                          style: const TextStyle(fontWeight: FontWeight.bold)),
                    ),
                  ],
                ),
              ),
            ),
            const SizedBox(height: 20),
            const _SectionHeader('About'),
            Card(
              child: Column(children: [
                _tile(Icons.store, 'Business', 'Malaiamman Agencies, Avenue Road, Bangalore'),
                _tile(Icons.calendar_today, 'Established', 'Since 1930 — 4 Generations'),
                _tile(Icons.phone, 'WhatsApp', '+91 95351 79856',
                    onTap: () => launchUrl(Uri.parse('https://wa.me/919535179856'))),
              ]),
            ),
            const SizedBox(height: 20),
            const _SectionHeader('Quick Links'),
            Card(
              child: Column(children: [
                _tile(Icons.open_in_browser, 'Open Website', 'View the live website',
                    onTap: () => launchUrl(Uri.parse('https://malaiammanagencies.com'))),
                _tile(Icons.copy, 'Copy API URL', _urlCtrl.text,
                    onTap: () => Clipboard.setData(ClipboardData(text: _urlCtrl.text))),
              ]),
            ),
            const SizedBox(height: 40),
            const Center(
              child: Text('Malaiamman Agencies Admin v1.0',
                  style: TextStyle(color: Color(0xFF4A3A00), fontSize: 12)),
            ),
          ],
        ),
      ),
    );
  }

  Widget _tile(IconData icon, String title, String subtitle, {VoidCallback? onTap}) {
    return ListTile(
      leading: Icon(icon, color: const Color(0xFFFF6B00), size: 20),
      title: Text(title, style: const TextStyle(color: Colors.white, fontSize: 14)),
      subtitle: Text(subtitle, style: const TextStyle(color: Color(0xFF9B8B00), fontSize: 12)),
      onTap: onTap,
      trailing: onTap != null ? const Icon(Icons.arrow_forward_ios, size: 12, color: Color(0xFF6B5B00)) : null,
    );
  }
}

class _SectionHeader extends StatelessWidget {
  final String text;
  const _SectionHeader(this.text);
  @override
  Widget build(BuildContext context) => Padding(
    padding: const EdgeInsets.only(bottom: 8),
    child: Text(text, style: const TextStyle(
        color: Color(0xFFFFB800), fontWeight: FontWeight.bold, fontSize: 13, letterSpacing: 1)),
  );
}
