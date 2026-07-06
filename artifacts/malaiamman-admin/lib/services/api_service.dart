import 'dart:convert';
import 'package:http/http.dart' as http;

class ApiService {
  final String baseUrl;
  ApiService(this.baseUrl);

  Map<String, String> get _headers => {'Content-Type': 'application/json'};

  Future<List<dynamic>> getProducts() async {
    final res = await http.get(Uri.parse('$baseUrl/products'), headers: _headers);
    final body = jsonDecode(res.body);
    if (body['success'] == true) return body['data'] as List;
    throw Exception(body['error'] ?? 'Failed');
  }

  Future<Map<String, dynamic>> createProduct(Map<String, dynamic> data) async {
    final res = await http.post(Uri.parse('$baseUrl/products'),
        headers: _headers, body: jsonEncode(data));
    final body = jsonDecode(res.body);
    if (body['success'] == true) return body['data'] as Map<String, dynamic>;
    throw Exception(body['error'] ?? 'Failed');
  }

  Future<Map<String, dynamic>> updateProduct(int id, Map<String, dynamic> data) async {
    final res = await http.put(Uri.parse('$baseUrl/products/$id'),
        headers: _headers, body: jsonEncode(data));
    final body = jsonDecode(res.body);
    if (body['success'] == true) return body['data'] as Map<String, dynamic>;
    throw Exception(body['error'] ?? 'Failed');
  }

  Future<void> deleteProduct(int id) async {
    final res = await http.delete(Uri.parse('$baseUrl/products/$id'), headers: _headers);
    final body = jsonDecode(res.body);
    if (body['success'] != true) throw Exception(body['error'] ?? 'Failed');
  }

  Future<List<dynamic>> getOrders() async {
    final res = await http.get(Uri.parse('$baseUrl/orders'), headers: _headers);
    final body = jsonDecode(res.body);
    if (body['success'] == true) return body['data'] as List;
    throw Exception(body['error'] ?? 'Failed');
  }

  Future<Map<String, dynamic>> updateOrderStatus(int id, String status, {String note = ''}) async {
    final res = await http.put(Uri.parse('$baseUrl/orders/$id/status'),
        headers: _headers, body: jsonEncode({'status': status, 'adminNote': note}));
    final body = jsonDecode(res.body);
    if (body['success'] == true) return body['data'] as Map<String, dynamic>;
    throw Exception(body['error'] ?? 'Failed');
  }

  Future<List<dynamic>> getEnquiries() async {
    final res = await http.get(Uri.parse('$baseUrl/enquiries'), headers: _headers);
    final body = jsonDecode(res.body);
    if (body['success'] == true) return body['data'] as List;
    throw Exception(body['error'] ?? 'Failed');
  }

  Future<Map<String, dynamic>> updateEnquiryStatus(int id, String status, {String note = ''}) async {
    final res = await http.put(Uri.parse('$baseUrl/enquiries/$id/status'),
        headers: _headers, body: jsonEncode({'status': status, 'adminNote': note}));
    final body = jsonDecode(res.body);
    if (body['success'] == true) return body['data'] as Map<String, dynamic>;
    throw Exception(body['error'] ?? 'Failed');
  }
}
