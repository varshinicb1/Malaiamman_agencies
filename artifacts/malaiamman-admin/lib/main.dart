import 'package:flutter/material.dart';
import 'package:shared_preferences/shared_preferences.dart';
import 'screens/dashboard_screen.dart';
import 'screens/products_screen.dart';
import 'screens/orders_screen.dart';
import 'screens/enquiries_screen.dart';
import 'screens/settings_screen.dart';
import 'services/api_service.dart';

void main() async {
  WidgetsFlutterBinding.ensureInitialized();
  final prefs = await SharedPreferences.getInstance();
  final apiUrl = prefs.getString('api_url') ?? '';
  runApp(MalaiammanAdminApp(initialApiUrl: apiUrl));
}

class MalaiammanAdminApp extends StatelessWidget {
  final String initialApiUrl;
  const MalaiammanAdminApp({super.key, required this.initialApiUrl});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Malaiamman Admin',
      debugShowCheckedModeBanner: false,
      theme: ThemeData(
        useMaterial3: true,
        colorScheme: ColorScheme.fromSeed(
          seedColor: const Color(0xFFFF6B00),
          brightness: Brightness.dark,
        ),
        scaffoldBackgroundColor: const Color(0xFF0F0A00),
        cardTheme: CardThemeData(
          color: const Color(0xFF1A1200),
          elevation: 0,
          shape: RoundedRectangleBorder(
            borderRadius: BorderRadius.circular(16),
            side: const BorderSide(color: Color(0xFF2A2000), width: 1),
          ),
        ),
        appBarTheme: const AppBarTheme(
          backgroundColor: Color(0xFF0F0A00),
          foregroundColor: Color(0xFFFFB800),
          elevation: 0,
          centerTitle: false,
          titleTextStyle: TextStyle(
            color: Color(0xFFFFB800),
            fontSize: 20,
            fontWeight: FontWeight.bold,
          ),
        ),
        inputDecorationTheme: InputDecorationTheme(
          filled: true,
          fillColor: const Color(0xFF1A1200),
          border: OutlineInputBorder(
            borderRadius: BorderRadius.circular(12),
            borderSide: const BorderSide(color: Color(0xFF2A2000)),
          ),
          enabledBorder: OutlineInputBorder(
            borderRadius: BorderRadius.circular(12),
            borderSide: const BorderSide(color: Color(0xFF2A2000)),
          ),
          focusedBorder: OutlineInputBorder(
            borderRadius: BorderRadius.circular(12),
            borderSide: const BorderSide(color: Color(0xFFFF6B00), width: 1.5),
          ),
          labelStyle: const TextStyle(color: Color(0xFF9B8B00)),
          hintStyle: const TextStyle(color: Color(0xFF4A3A00)),
        ),
        elevatedButtonTheme: ElevatedButtonThemeData(
          style: ElevatedButton.styleFrom(
            backgroundColor: const Color(0xFFFF6B00),
            foregroundColor: Colors.white,
            elevation: 0,
            shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12)),
            padding: const EdgeInsets.symmetric(vertical: 14),
          ),
        ),
        floatingActionButtonTheme: const FloatingActionButtonThemeData(
          backgroundColor: Color(0xFFFF6B00),
          foregroundColor: Colors.white,
        ),
      ),
      home: initialApiUrl.isEmpty
          ? const SetupScreen()
          : MainShell(apiUrl: initialApiUrl),
    );
  }
}

class SetupScreen extends StatefulWidget {
  const SetupScreen({super.key});
  @override
  State<SetupScreen> createState() => _SetupScreenState();
}

class _SetupScreenState extends State<SetupScreen> {
  final _ctrl = TextEditingController();
  bool _saving = false;
  String _error = '';

  Future<void> _save() async {
    final url = _ctrl.text.trim();
    if (url.isEmpty) { setState(() => _error = 'Enter the API URL'); return; }
    setState(() { _saving = true; _error = ''; });
    try {
      final api = ApiService(url);
      await api.getProducts();
      final prefs = await SharedPreferences.getInstance();
      await prefs.setString('api_url', url);
      if (!mounted) return;
      Navigator.of(context).pushReplacement(
        MaterialPageRoute(builder: (_) => MainShell(apiUrl: url)),
      );
    } catch (e) {
      setState(() { _saving = false; _error = 'Could not connect. Check the URL.'; });
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: SafeArea(
        child: SingleChildScrollView(
          padding: const EdgeInsets.all(28),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.stretch,
            children: [
              const SizedBox(height: 48),
              const Text('🪔', textAlign: TextAlign.center, style: TextStyle(fontSize: 72)),
              const SizedBox(height: 20),
              const Text('Malaiamman Agencies',
                textAlign: TextAlign.center,
                style: TextStyle(fontSize: 26, fontWeight: FontWeight.bold, color: Color(0xFFFFB800)),
              ),
              const Text('Admin Panel',
                textAlign: TextAlign.center,
                style: TextStyle(color: Color(0xFF9B8B00), fontSize: 14),
              ),
              const SizedBox(height: 48),
              const Text('Connect to your server',
                style: TextStyle(color: Color(0xFFFFB800), fontWeight: FontWeight.bold, fontSize: 16),
              ),
              const SizedBox(height: 8),
              const Text(
                'Enter the API URL of your deployed website (e.g. https://yourapp.replit.app/api)',
                style: TextStyle(color: Color(0xFF6B5B00), fontSize: 13),
              ),
              const SizedBox(height: 16),
              TextField(
                controller: _ctrl,
                keyboardType: TextInputType.url,
                decoration: const InputDecoration(
                  labelText: 'API Server URL',
                  hintText: 'https://your-app.replit.app/api',
                  prefixIcon: Icon(Icons.link, color: Color(0xFFFF6B00)),
                ),
                style: const TextStyle(color: Colors.white),
                onSubmitted: (_) => _save(),
              ),
              if (_error.isNotEmpty) ...[
                const SizedBox(height: 8),
                Text(_error, style: const TextStyle(color: Colors.redAccent, fontSize: 13)),
              ],
              const SizedBox(height: 20),
              ElevatedButton(
                onPressed: _saving ? null : _save,
                child: _saving
                    ? const SizedBox(height: 20, width: 20, child: CircularProgressIndicator(color: Colors.white, strokeWidth: 2))
                    : const Text('Connect & Enter Admin', style: TextStyle(fontWeight: FontWeight.bold, fontSize: 16)),
              ),
            ],
          ),
        ),
      ),
    );
  }
}

class MainShell extends StatefulWidget {
  final String apiUrl;
  const MainShell({super.key, required this.apiUrl});
  @override
  State<MainShell> createState() => _MainShellState();
}

class _MainShellState extends State<MainShell> {
  int _idx = 0;
  late final ApiService _api;

  @override
  void initState() {
    super.initState();
    _api = ApiService(widget.apiUrl);
  }

  @override
  Widget build(BuildContext context) {
    final screens = [
      DashboardScreen(api: _api, onTabChange: (i) => setState(() => _idx = i)),
      ProductsScreen(api: _api),
      OrdersScreen(api: _api),
      EnquiriesScreen(api: _api),
      SettingsScreen(currentUrl: widget.apiUrl),
    ];

    return Scaffold(
      body: IndexedStack(index: _idx, children: screens),
      bottomNavigationBar: NavigationBar(
        backgroundColor: const Color(0xFF1A1200),
        indicatorColor: const Color(0xFFFF6B00).withValues(alpha: 0.25),
        selectedIndex: _idx,
        onDestinationSelected: (i) => setState(() => _idx = i),
        destinations: const [
          NavigationDestination(icon: Icon(Icons.dashboard_outlined), selectedIcon: Icon(Icons.dashboard, color: Color(0xFFFF6B00)), label: 'Dashboard'),
          NavigationDestination(icon: Icon(Icons.inventory_2_outlined), selectedIcon: Icon(Icons.inventory_2, color: Color(0xFFFF6B00)), label: 'Products'),
          NavigationDestination(icon: Icon(Icons.shopping_cart_outlined), selectedIcon: Icon(Icons.shopping_cart, color: Color(0xFFFF6B00)), label: 'Orders'),
          NavigationDestination(icon: Icon(Icons.support_agent_outlined), selectedIcon: Icon(Icons.support_agent, color: Color(0xFFFF6B00)), label: 'Enquiries'),
          NavigationDestination(icon: Icon(Icons.settings_outlined), selectedIcon: Icon(Icons.settings, color: Color(0xFFFF6B00)), label: 'Settings'),
        ],
      ),
    );
  }
}
