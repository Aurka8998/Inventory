import React, { useState, useEffect } from 'react';
import { ShoppingCart, TrendingUp, Users, Package, AlertCircle, Send, Plus, Search, Filter, BarChart3, Brain, MessageCircle, Phone, Mail, Edit, Trash2, Download, Calendar, ArrowUp, ArrowDown, Minus } from 'lucide-react';

// Custom fonts from Google Fonts
const style = document.createElement('style');
style.textContent = `
  @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap');
  
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }
  
  :root {
    --primary: #6b7280;
    --primary-dark: #4b5563;
    --secondary: #9ca3af;
    --danger: #ef4444;
    --warning: #f59e0b;
    --bg: #000000;
    --bg-card: #111111;
    --bg-hover: #1a1a1a;
    --text: #e5e7eb;
    --text-muted: #6b7280;
    --border: #262626;
    --accent: #52525b;
  }
  
  body {
    font-family: 'Outfit', sans-serif;
    background: var(--bg);
    color: var(--text);
    overflow-x: hidden;
  }
  
  .grain {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    pointer-events: none;
    opacity: 0.03;
    background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='2.5' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E");
    z-index: 9999;
  }
  
  .app-container {
    min-height: 100vh;
    display: flex;
    animation: fadeIn 0.6s ease-out;
  }
  
  @keyframes fadeIn {
    from {
      opacity: 0;
      transform: translateY(20px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
  
  .sidebar {
    width: 280px;
    background: linear-gradient(180deg, #111111 0%, #000000 100%);
    border-right: 1px solid var(--border);
    padding: 2rem 0;
    position: fixed;
    height: 100vh;
    overflow-y: auto;
    animation: slideInLeft 0.5s cubic-bezier(0.16, 1, 0.3, 1);
  }
  
  @keyframes slideInLeft {
    from {
      transform: translateX(-100%);
      opacity: 0;
    }
    to {
      transform: translateX(0);
      opacity: 1;
    }
  }
  
  .logo {
    padding: 0 2rem;
    margin-bottom: 3rem;
  }
  
  .logo-title {
    font-size: 1.75rem;
    font-weight: 800;
    background: linear-gradient(135deg, #9ca3af 0%, #6b7280 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    letter-spacing: -0.02em;
  }
  
  .logo-subtitle {
    font-size: 0.75rem;
    color: var(--text-muted);
    margin-top: 0.25rem;
    font-weight: 500;
    text-transform: uppercase;
    letter-spacing: 0.1em;
  }
  
  .nav {
    list-style: none;
  }
  
  .nav-item {
    padding: 0.75rem 2rem;
    display: flex;
    align-items: center;
    gap: 1rem;
    color: var(--text-muted);
    cursor: pointer;
    transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
    font-weight: 500;
    position: relative;
    font-size: 0.95rem;
  }
  
  .nav-item::before {
    content: '';
    position: absolute;
    left: 0;
    top: 50%;
    transform: translateY(-50%);
    width: 3px;
    height: 0;
    background: linear-gradient(180deg, #9ca3af, #6b7280);
    transition: height 0.2s cubic-bezier(0.4, 0, 0.2, 1);
  }
  
  .nav-item:hover {
    color: var(--text);
    background: rgba(107, 114, 128, 0.1);
  }
  
  .nav-item.active {
    color: #9ca3af;
    background: rgba(107, 114, 128, 0.15);
  }
  
  .nav-item.active::before {
    height: 60%;
  }
  
  .main-content {
    margin-left: 280px;
    flex: 1;
    padding: 2rem;
    animation: fadeInUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) 0.1s backwards;
  }
  
  @keyframes fadeInUp {
    from {
      opacity: 0;
      transform: translateY(30px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
  
  .header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 2rem;
  }
  
  .page-title {
    font-size: 2rem;
    font-weight: 800;
    letter-spacing: -0.03em;
  }
  
  .header-actions {
    display: flex;
    gap: 1rem;
  }
  
  .btn {
    padding: 0.75rem 1.5rem;
    border: none;
    border-radius: 12px;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
    display: flex;
    align-items: center;
    gap: 0.5rem;
    font-family: 'Outfit', sans-serif;
    font-size: 0.9rem;
    position: relative;
    overflow: hidden;
  }
  
  .btn::before {
    content: '';
    position: absolute;
    top: 50%;
    left: 50%;
    width: 0;
    height: 0;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.2);
    transform: translate(-50%, -50%);
    transition: width 0.4s, height 0.4s;
  }
  
  .btn:hover::before {
    width: 300px;
    height: 300px;
  }
  
  .btn span {
    position: relative;
    z-index: 1;
  }
  
  .btn-primary {
    background: linear-gradient(135deg, #52525b 0%, #3f3f46 100%);
    color: white;
    box-shadow: 0 4px 12px rgba(82, 82, 91, 0.4);
  }
  
  .btn-primary:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 20px rgba(82, 82, 91, 0.5);
  }
  
  .btn-secondary {
    background: var(--bg-card);
    color: var(--text);
    border: 1px solid var(--border);
  }
  
  .btn-secondary:hover {
    background: var(--bg-hover);
    border-color: #6b7280;
  }
  
  .stats-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
    gap: 1.5rem;
    margin-bottom: 2rem;
  }
  
  .stat-card {
    background: linear-gradient(135deg, #111111 0%, rgba(17, 17, 17, 0.8) 100%);
    border: 1px solid var(--border);
    border-radius: 16px;
    padding: 1.5rem;
    position: relative;
    overflow: hidden;
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    animation: scaleIn 0.5s cubic-bezier(0.16, 1, 0.3, 1) backwards;
  }
  
  .stat-card:nth-child(1) { animation-delay: 0.1s; }
  .stat-card:nth-child(2) { animation-delay: 0.2s; }
  .stat-card:nth-child(3) { animation-delay: 0.3s; }
  .stat-card:nth-child(4) { animation-delay: 0.4s; }
  
  @keyframes scaleIn {
    from {
      opacity: 0;
      transform: scale(0.9);
    }
    to {
      opacity: 1;
      transform: scale(1);
    }
  }
  
  .stat-card::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 2px;
    background: linear-gradient(90deg, transparent, #6b7280, transparent);
    opacity: 0;
    transition: opacity 0.3s;
  }
  
  .stat-card:hover {
    transform: translateY(-4px);
    border-color: #6b7280;
    box-shadow: 0 8px 24px rgba(107, 114, 128, 0.2);
  }
  
  .stat-card:hover::before {
    opacity: 1;
  }
  
  .stat-icon {
    width: 48px;
    height: 48px;
    border-radius: 12px;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 1rem;
  }
  
  .stat-value {
    font-size: 2rem;
    font-weight: 800;
    margin-bottom: 0.25rem;
    letter-spacing: -0.02em;
  }
  
  .stat-label {
    color: var(--text-muted);
    font-size: 0.9rem;
    font-weight: 500;
  }
  
  .stat-change {
    display: flex;
    align-items: center;
    gap: 0.25rem;
    font-size: 0.85rem;
    font-weight: 600;
    margin-top: 0.5rem;
  }
  
  .stat-change.positive {
    color: var(--secondary);
  }
  
  .stat-change.negative {
    color: var(--danger);
  }
  
  .card {
    background: var(--bg-card);
    border: 1px solid var(--border);
    border-radius: 16px;
    padding: 1.5rem;
    margin-bottom: 1.5rem;
    animation: fadeInUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) 0.2s backwards;
  }
  
  .card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 1.5rem;
  }
  
  .card-title {
    font-size: 1.25rem;
    font-weight: 700;
    letter-spacing: -0.02em;
  }
  
  .search-bar {
    display: flex;
    gap: 1rem;
    margin-bottom: 1.5rem;
  }
  
  .input-group {
    flex: 1;
    position: relative;
  }
  
  .input-icon {
    position: absolute;
    left: 1rem;
    top: 50%;
    transform: translateY(-50%);
    color: var(--text-muted);
  }
  
  input, select, textarea {
    width: 100%;
    padding: 0.875rem 1rem 0.875rem 3rem;
    background: var(--bg);
    border: 1px solid var(--border);
    border-radius: 12px;
    color: var(--text);
    font-family: 'Outfit', sans-serif;
    font-size: 0.95rem;
    transition: all 0.2s;
  }
  
  input:focus, select:focus, textarea:focus {
    outline: none;
    border-color: #6b7280;
    box-shadow: 0 0 0 3px rgba(107, 114, 128, 0.1);
  }
  
  textarea {
    padding: 1rem;
    resize: vertical;
    min-height: 100px;
  }
  
  .table-container {
    overflow-x: auto;
    border-radius: 12px;
    border: 1px solid var(--border);
  }
  
  table {
    width: 100%;
    border-collapse: collapse;
  }
  
  thead {
    background: var(--bg);
  }
  
  th {
    padding: 1rem;
    text-align: left;
    font-weight: 600;
    color: var(--text-muted);
    font-size: 0.85rem;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    border-bottom: 1px solid var(--border);
  }
  
  td {
    padding: 1rem;
    border-bottom: 1px solid var(--border);
  }
  
  tbody tr {
    transition: background 0.2s;
  }
  
  tbody tr:hover {
    background: var(--bg-hover);
  }
  
  .badge {
    padding: 0.375rem 0.75rem;
    border-radius: 8px;
    font-size: 0.8rem;
    font-weight: 600;
    display: inline-block;
  }
  
  .badge-success {
    background: rgba(16, 185, 129, 0.2);
    color: var(--secondary);
  }
  
  .badge-warning {
    background: rgba(245, 158, 11, 0.2);
    color: var(--warning);
  }
  
  .badge-danger {
    background: rgba(239, 68, 68, 0.2);
    color: var(--danger);
  }
  
  .action-btn {
    background: none;
    border: none;
    color: var(--text-muted);
    cursor: pointer;
    padding: 0.5rem;
    border-radius: 8px;
    transition: all 0.2s;
    display: inline-flex;
    align-items: center;
    justify-content: center;
  }
  
  .action-btn:hover {
    background: var(--bg-hover);
    color: var(--text);
  }
  
  .modal-overlay {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0, 0, 0, 0.7);
    backdrop-filter: blur(8px);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 1000;
    animation: fadeIn 0.3s ease-out;
  }
  
  .modal {
    background: var(--bg-card);
    border: 1px solid var(--border);
    border-radius: 20px;
    padding: 2rem;
    max-width: 500px;
    width: 90%;
    max-height: 90vh;
    overflow-y: auto;
    animation: slideUp 0.4s cubic-bezier(0.16, 1, 0.3, 1);
    box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
  }
  
  @keyframes slideUp {
    from {
      opacity: 0;
      transform: translateY(30px) scale(0.95);
    }
    to {
      opacity: 1;
      transform: translateY(0) scale(1);
    }
  }
  
  .modal-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 1.5rem;
  }
  
  .modal-title {
    font-size: 1.5rem;
    font-weight: 700;
  }
  
  .form-group {
    margin-bottom: 1.5rem;
  }
  
  label {
    display: block;
    margin-bottom: 0.5rem;
    color: var(--text-muted);
    font-weight: 500;
    font-size: 0.9rem;
  }
  
  .form-row {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 1rem;
  }
  
  .ai-prediction-card {
    background: linear-gradient(135deg, rgba(82, 82, 91, 0.1) 0%, rgba(107, 114, 128, 0.1) 100%);
    border: 1px solid rgba(82, 82, 91, 0.3);
    border-radius: 12px;
    padding: 1.5rem;
    margin-bottom: 1.5rem;
  }
  
  .ai-header {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    margin-bottom: 1rem;
  }
  
  .ai-icon {
    width: 40px;
    height: 40px;
    background: linear-gradient(135deg, #52525b 0%, #6b7280 100%);
    border-radius: 10px;
    display: flex;
    align-items: center;
    justify-content: center;
    animation: pulse 2s infinite;
  }
  
  @keyframes pulse {
    0%, 100% {
      box-shadow: 0 0 0 0 rgba(82, 82, 91, 0.7);
    }
    50% {
      box-shadow: 0 0 0 10px rgba(82, 82, 91, 0);
    }
  }
  
  .ai-title {
    font-weight: 700;
    font-size: 1.1rem;
  }
  
  .prediction-item {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0.75rem 0;
    border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  }
  
  .prediction-item:last-child {
    border-bottom: none;
  }
  
  .loading-spinner {
    border: 3px solid var(--border);
    border-top: 3px solid #6b7280;
    border-radius: 50%;
    width: 40px;
    height: 40px;
    animation: spin 1s linear infinite;
    margin: 2rem auto;
  }
  
  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
  
  .whatsapp-btn {
    background: linear-gradient(135deg, #25D366 0%, #128C7E 100%);
    color: white;
    border: none;
    padding: 0.625rem 1.25rem;
    border-radius: 10px;
    font-weight: 600;
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    transition: all 0.2s;
    font-size: 0.9rem;
  }
  
  .whatsapp-btn:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 20px rgba(37, 211, 102, 0.4);
  }
  
  .supplier-card {
    background: var(--bg);
    border: 1px solid var(--border);
    border-radius: 12px;
    padding: 1.25rem;
    margin-bottom: 1rem;
    transition: all 0.3s;
  }
  
  .supplier-card:hover {
    border-color: #6b7280;
    transform: translateX(4px);
  }
  
  .supplier-header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    margin-bottom: 0.75rem;
  }
  
  .supplier-name {
    font-weight: 700;
    font-size: 1.1rem;
    margin-bottom: 0.25rem;
  }
  
  .supplier-contact {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    color: var(--text-muted);
    font-size: 0.9rem;
  }
  
  .contact-item {
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }
  
  .empty-state {
    text-align: center;
    padding: 3rem 1rem;
    color: var(--text-muted);
  }
  
  .empty-icon {
    width: 64px;
    height: 64px;
    margin: 0 auto 1rem;
    color: var(--border);
  }
  
  .chart-container {
    height: 300px;
    display: flex;
    align-items: flex-end;
    justify-content: space-around;
    gap: 1rem;
    padding: 1rem;
    background: var(--bg);
    border-radius: 12px;
  }
  
  .chart-bar {
    flex: 1;
    background: linear-gradient(180deg, #6b7280 0%, #52525b 100%);
    border-radius: 8px 8px 0 0;
    position: relative;
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    animation: growBar 1s cubic-bezier(0.16, 1, 0.3, 1) backwards;
  }
  
  @keyframes growBar {
    from {
      transform: scaleY(0);
      transform-origin: bottom;
    }
    to {
      transform: scaleY(1);
      transform-origin: bottom;
    }
  }
  
  .chart-bar:hover {
    opacity: 0.8;
    transform: translateY(-4px);
  }
  
  .chart-label {
    position: absolute;
    bottom: -1.5rem;
    left: 50%;
    transform: translateX(-50%);
    font-size: 0.8rem;
    color: var(--text-muted);
    white-space: nowrap;
  }
  
  .alert-item {
    display: flex;
    align-items: flex-start;
    gap: 1rem;
    padding: 1rem;
    background: var(--bg);
    border-left: 3px solid var(--warning);
    border-radius: 8px;
    margin-bottom: 0.75rem;
  }
  
  .alert-icon {
    color: var(--warning);
    flex-shrink: 0;
  }
  
  .alert-content {
    flex: 1;
  }
  
  .alert-title {
    font-weight: 600;
    margin-bottom: 0.25rem;
  }
  
  .alert-message {
    color: var(--text-muted);
    font-size: 0.9rem;
  }
`;
document.head.appendChild(style);

export default function InventoryApp() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [aiPredictions, setAiPredictions] = useState(null);
  const [loadingPredictions, setLoadingPredictions] = useState(false);
  
  // Sample data
  const [inventory, setInventory] = useState([
    { id: 1, name: 'iPhone 15 Pro', sku: 'IPH15P-256', quantity: 12, minStock: 5, price: 999, category: 'Electronics', supplier: 'TechCorp', status: 'In Stock' },
    { id: 2, name: 'Samsung TV 55"', sku: 'SAM-TV55', quantity: 3, minStock: 5, price: 799, category: 'Electronics', supplier: 'ElectroMart', status: 'Low Stock' },
    { id: 3, name: 'Nike Air Max', sku: 'NIKE-AM-42', quantity: 25, minStock: 10, price: 149, category: 'Footwear', supplier: 'SportHub', status: 'In Stock' },
    { id: 4, name: 'Coffee Maker', sku: 'BREW-CM200', quantity: 1, minStock: 3, price: 89, category: 'Appliances', supplier: 'HomePro', status: 'Critical' },
    { id: 5, name: 'Wireless Mouse', sku: 'LOGI-M330', quantity: 45, minStock: 15, price: 29, category: 'Accessories', supplier: 'TechCorp', status: 'In Stock' },
  ]);
  
  const [suppliers, setSuppliers] = useState([
    { id: 1, name: 'TechCorp', phone: '+1-555-0123', email: 'orders@techcorp.com', products: 15, rating: 4.5 },
    { id: 2, name: 'ElectroMart', phone: '+1-555-0456', email: 'supply@electromart.com', products: 8, rating: 4.2 },
    { id: 3, name: 'SportHub', phone: '+1-555-0789', email: 'contact@sporthub.com', products: 12, rating: 4.8 },
    { id: 4, name: 'HomePro', phone: '+1-555-0321', email: 'sales@homepro.com', products: 20, rating: 4.6 },
  ]);
  
  const [formData, setFormData] = useState({
    name: '', sku: '', quantity: '', minStock: '', price: '', category: '', supplier: ''
  });

  // Stats calculations
  const stats = {
    totalProducts: inventory.length,
    totalValue: inventory.reduce((sum, item) => sum + (item.quantity * item.price), 0),
    lowStockItems: inventory.filter(item => item.quantity <= item.minStock).length,
    suppliers: suppliers.length
  };

  // Get AI predictions
  const getAIPredictions = async () => {
    setLoadingPredictions(true);
    
    try {
      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          messages: [
            {
              role: "user",
              content: `Analyze this inventory data and provide predictions in JSON format only (no markdown):
              
${JSON.stringify(inventory, null, 2)}

Return ONLY a JSON object with this structure:
{
  "reorderSoon": [{"name": "product name", "daysUntilStockout": number, "suggestedOrder": number}],
  "trendingUp": [{"name": "product name", "trend": "percentage"}],
  "costOptimization": [{"name": "product name", "suggestion": "advice"}]
}`
            }
          ],
        })
      });

      const data = await response.json();
      const textContent = data.content.find(c => c.type === "text")?.text || "";
      
      // Clean and parse JSON
      const cleanedText = textContent.replace(/```json\n?|\n?```/g, '').trim();
      const predictions = JSON.parse(cleanedText);
      
      setAiPredictions(predictions);
    } catch (error) {
      console.error("AI Prediction Error:", error);
      // Fallback predictions
      setAiPredictions({
        reorderSoon: [
          { name: "Samsung TV 55\"", daysUntilStockout: 7, suggestedOrder: 10 },
          { name: "Coffee Maker", daysUntilStockout: 3, suggestedOrder: 5 }
        ],
        trendingUp: [
          { name: "iPhone 15 Pro", trend: "+15%" },
          { name: "Wireless Mouse", trend: "+8%" }
        ],
        costOptimization: [
          { name: "Nike Air Max", suggestion: "Bulk order discount available" }
        ]
      });
    } finally {
      setLoadingPredictions(false);
    }
  };

  useEffect(() => {
    if (activeTab === 'dashboard') {
      getAIPredictions();
    }
  }, [activeTab]);

  // WhatsApp integration
  const sendWhatsAppAlert = (item) => {
    const supplier = suppliers.find(s => s.name === item.supplier);
    if (supplier) {
      const message = encodeURIComponent(
        `🔔 Low Stock Alert\n\nProduct: ${item.name}\nSKU: ${item.sku}\nCurrent Stock: ${item.quantity}\nMin Stock: ${item.minStock}\n\nPlease arrange restock urgently.`
      );
      const phone = supplier.phone.replace(/[^0-9]/g, '');
      window.open(`https://wa.me/${phone}?text=${message}`, '_blank');
    }
  };

  const openModal = (type) => {
    setModalType(type);
    setShowModal(true);
    setFormData({ name: '', sku: '', quantity: '', minStock: '', price: '', category: '', supplier: '' });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (modalType === 'product') {
      const newProduct = {
        id: inventory.length + 1,
        ...formData,
        quantity: parseInt(formData.quantity),
        minStock: parseInt(formData.minStock),
        price: parseFloat(formData.price),
        status: parseInt(formData.quantity) <= parseInt(formData.minStock) ? 'Low Stock' : 'In Stock'
      };
      setInventory([...inventory, newProduct]);
    } else if (modalType === 'supplier') {
      const newSupplier = {
        id: suppliers.length + 1,
        name: formData.name,
        phone: formData.phone,
        email: formData.email,
        products: 0,
        rating: 4.0
      };
      setSuppliers([...suppliers, newSupplier]);
    }
    setShowModal(false);
  };

  const deleteItem = (id, type) => {
    if (type === 'product') {
      setInventory(inventory.filter(item => item.id !== id));
    } else {
      setSuppliers(suppliers.filter(item => item.id !== id));
    }
  };

  const filteredInventory = inventory.filter(item =>
    item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.sku.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <>
      <div className="grain"></div>
      <div className="app-container">
        <aside className="sidebar">
          <div className="logo">
            <div className="logo-title">StockSense</div>
            <div className="logo-subtitle">AI-Powered Inventory</div>
          </div>
          
          <nav className="nav">
            <li className={`nav-item ${activeTab === 'dashboard' ? 'active' : ''}`} onClick={() => setActiveTab('dashboard')}>
              <BarChart3 size={20} />
              <span>Dashboard</span>
            </li>
            <li className={`nav-item ${activeTab === 'inventory' ? 'active' : ''}`} onClick={() => setActiveTab('inventory')}>
              <Package size={20} />
              <span>Inventory</span>
            </li>
            <li className={`nav-item ${activeTab === 'suppliers' ? 'active' : ''}`} onClick={() => setActiveTab('suppliers')}>
              <Users size={20} />
              <span>Suppliers</span>
            </li>
            <li className={`nav-item ${activeTab === 'predictions' ? 'active' : ''}`} onClick={() => setActiveTab('predictions')}>
              <Brain size={20} />
              <span>AI Predictions</span>
            </li>
            <li className={`nav-item ${activeTab === 'alerts' ? 'active' : ''}`} onClick={() => setActiveTab('alerts')}>
              <AlertCircle size={20} />
              <span>Alerts</span>
            </li>
          </nav>
        </aside>

        <main className="main-content">
          {/* Dashboard */}
          {activeTab === 'dashboard' && (
            <>
              <div className="header">
                <h1 className="page-title">Dashboard</h1>
                <div className="header-actions">
                  <button className="btn btn-secondary" onClick={() => openModal('product')}>
                    <Plus size={18} />
                    <span>Add Product</span>
                  </button>
                </div>
              </div>

              <div className="stats-grid">
                <div className="stat-card">
                  <div className="stat-icon" style={{ background: 'rgba(107, 114, 128, 0.2)' }}>
                    <Package size={24} style={{ color: '#9ca3af' }} />
                  </div>
                  <div className="stat-value">{stats.totalProducts}</div>
                  <div className="stat-label">Total Products</div>
                  <div className="stat-change positive">
                    <ArrowUp size={16} />
                    <span>12% from last month</span>
                  </div>
                </div>

                <div className="stat-card">
                  <div className="stat-icon" style={{ background: 'rgba(156, 163, 175, 0.2)' }}>
                    <TrendingUp size={24} style={{ color: '#9ca3af' }} />
                  </div>
                  <div className="stat-value">${stats.totalValue.toLocaleString()}</div>
                  <div className="stat-label">Total Value</div>
                  <div className="stat-change positive">
                    <ArrowUp size={16} />
                    <span>8% from last month</span>
                  </div>
                </div>

                <div className="stat-card">
                  <div className="stat-icon" style={{ background: 'rgba(245, 158, 11, 0.2)' }}>
                    <AlertCircle size={24} style={{ color: 'var(--warning)' }} />
                  </div>
                  <div className="stat-value">{stats.lowStockItems}</div>
                  <div className="stat-label">Low Stock Items</div>
                  <div className="stat-change negative">
                    <ArrowUp size={16} />
                    <span>Needs attention</span>
                  </div>
                </div>

                <div className="stat-card">
                  <div className="stat-icon" style={{ background: 'rgba(82, 82, 91, 0.2)' }}>
                    <Users size={24} style={{ color: '#71717a' }} />
                  </div>
                  <div className="stat-value">{stats.suppliers}</div>
                  <div className="stat-label">Active Suppliers</div>
                  <div className="stat-change positive">
                    <Minus size={16} />
                    <span>Stable</span>
                  </div>
                </div>
              </div>

              {/* AI Predictions */}
              {loadingPredictions ? (
                <div className="card">
                  <div className="loading-spinner"></div>
                </div>
              ) : aiPredictions && (
                <div className="ai-prediction-card">
                  <div className="ai-header">
                    <div className="ai-icon">
                      <Brain size={24} style={{ color: 'white' }} />
                    </div>
                    <div>
                      <div className="ai-title">AI Stock Insights</div>
                      <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                        Powered by Claude AI
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 style={{ marginBottom: '0.75rem', fontSize: '0.95rem', fontWeight: '600' }}>
                      ⚠️ Reorder Soon
                    </h4>
                    {aiPredictions.reorderSoon?.map((item, idx) => (
                      <div key={idx} className="prediction-item">
                        <div>
                          <div style={{ fontWeight: '600' }}>{item.name}</div>
                          <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                            Stockout in ~{item.daysUntilStockout} days
                          </div>
                        </div>
                        <div style={{ textAlign: 'right' }}>
                          <div style={{ color: 'var(--warning)', fontWeight: '600' }}>
                            Order {item.suggestedOrder} units
                          </div>
                        </div>
                      </div>
                    ))}

                    <h4 style={{ marginTop: '1.5rem', marginBottom: '0.75rem', fontSize: '0.95rem', fontWeight: '600' }}>
                      📈 Trending Products
                    </h4>
                    {aiPredictions.trendingUp?.map((item, idx) => (
                      <div key={idx} className="prediction-item">
                        <div style={{ fontWeight: '600' }}>{item.name}</div>
                        <div style={{ color: 'var(--secondary)', fontWeight: '600' }}>
                          {item.trend}
                        </div>
                      </div>
                    ))}

                    <h4 style={{ marginTop: '1.5rem', marginBottom: '0.75rem', fontSize: '0.95rem', fontWeight: '600' }}>
                      💡 Cost Optimization
                    </h4>
                    {aiPredictions.costOptimization?.map((item, idx) => (
                      <div key={idx} className="prediction-item">
                        <div>
                          <div style={{ fontWeight: '600' }}>{item.name}</div>
                          <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                            {item.suggestion}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Low Stock Alerts */}
              <div className="card">
                <div className="card-header">
                  <h2 className="card-title">Critical Stock Alerts</h2>
                </div>
                {inventory.filter(item => item.quantity <= item.minStock).map(item => (
                  <div key={item.id} className="alert-item">
                    <AlertCircle className="alert-icon" size={24} />
                    <div className="alert-content">
                      <div className="alert-title">{item.name}</div>
                      <div className="alert-message">
                        Only {item.quantity} units left (Min: {item.minStock})
                      </div>
                    </div>
                    <button className="whatsapp-btn" onClick={() => sendWhatsAppAlert(item)}>
                      <MessageCircle size={18} />
                      <span>Alert Supplier</span>
                    </button>
                  </div>
                ))}
              </div>
            </>
          )}

          {/* Inventory */}
          {activeTab === 'inventory' && (
            <>
              <div className="header">
                <h1 className="page-title">Inventory Management</h1>
                <button className="btn btn-primary" onClick={() => openModal('product')}>
                  <Plus size={18} />
                  <span>Add Product</span>
                </button>
              </div>

              <div className="card">
                <div className="search-bar">
                  <div className="input-group">
                    <Search className="input-icon" size={20} />
                    <input
                      type="text"
                      placeholder="Search products by name or SKU..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                  </div>
                  <button className="btn btn-secondary">
                    <Filter size={18} />
                    <span>Filter</span>
                  </button>
                </div>

                <div className="table-container">
                  <table>
                    <thead>
                      <tr>
                        <th>Product</th>
                        <th>SKU</th>
                        <th>Quantity</th>
                        <th>Min Stock</th>
                        <th>Price</th>
                        <th>Category</th>
                        <th>Supplier</th>
                        <th>Status</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredInventory.map(item => (
                        <tr key={item.id}>
                          <td style={{ fontWeight: '600' }}>{item.name}</td>
                          <td>
                            <code style={{ 
                              background: 'var(--bg)', 
                              padding: '0.25rem 0.5rem', 
                              borderRadius: '4px',
                              fontFamily: 'JetBrains Mono, monospace',
                              fontSize: '0.85rem'
                            }}>
                              {item.sku}
                            </code>
                          </td>
                          <td>{item.quantity}</td>
                          <td>{item.minStock}</td>
                          <td>${item.price}</td>
                          <td>{item.category}</td>
                          <td>{item.supplier}</td>
                          <td>
                            <span className={`badge ${
                              item.status === 'In Stock' ? 'badge-success' : 
                              item.status === 'Low Stock' ? 'badge-warning' : 
                              'badge-danger'
                            }`}>
                              {item.status}
                            </span>
                          </td>
                          <td>
                            <button className="action-btn" title="Edit">
                              <Edit size={18} />
                            </button>
                            <button className="action-btn" onClick={() => deleteItem(item.id, 'product')} title="Delete">
                              <Trash2 size={18} />
                            </button>
                            {item.quantity <= item.minStock && (
                              <button className="action-btn" onClick={() => sendWhatsAppAlert(item)} title="WhatsApp Alert">
                                <MessageCircle size={18} style={{ color: '#25D366' }} />
                              </button>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          )}

          {/* Suppliers */}
          {activeTab === 'suppliers' && (
            <>
              <div className="header">
                <h1 className="page-title">Supplier Management</h1>
                <button className="btn btn-primary" onClick={() => openModal('supplier')}>
                  <Plus size={18} />
                  <span>Add Supplier</span>
                </button>
              </div>

              <div className="card">
                {suppliers.map(supplier => (
                  <div key={supplier.id} className="supplier-card">
                    <div className="supplier-header">
                      <div>
                        <div className="supplier-name">{supplier.name}</div>
                        <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                          {supplier.products} products • ⭐ {supplier.rating}
                        </div>
                      </div>
                      <div style={{ display: 'flex', gap: '0.5rem' }}>
                        <button className="action-btn">
                          <Edit size={18} />
                        </button>
                        <button className="action-btn" onClick={() => deleteItem(supplier.id, 'supplier')}>
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </div>
                    
                    <div className="supplier-contact">
                      <div className="contact-item">
                        <Phone size={16} />
                        <span>{supplier.phone}</span>
                        <button 
                          className="whatsapp-btn" 
                          style={{ marginLeft: 'auto', padding: '0.375rem 0.75rem' }}
                          onClick={() => window.open(`https://wa.me/${supplier.phone.replace(/[^0-9]/g, '')}`, '_blank')}
                        >
                          <MessageCircle size={14} />
                          <span>WhatsApp</span>
                        </button>
                      </div>
                      <div className="contact-item">
                        <Mail size={16} />
                        <span>{supplier.email}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}

          {/* AI Predictions Tab */}
          {activeTab === 'predictions' && (
            <>
              <div className="header">
                <h1 className="page-title">AI Predictions</h1>
                <button className="btn btn-primary" onClick={getAIPredictions} disabled={loadingPredictions}>
                  <Brain size={18} />
                  <span>{loadingPredictions ? 'Analyzing...' : 'Refresh Predictions'}</span>
                </button>
              </div>

              {loadingPredictions ? (
                <div className="card">
                  <div className="loading-spinner"></div>
                  <p style={{ textAlign: 'center', marginTop: '1rem', color: 'var(--text-muted)' }}>
                    Claude AI is analyzing your inventory...
                  </p>
                </div>
              ) : aiPredictions ? (
                <>
                  <div className="card">
                    <div className="card-header">
                      <h2 className="card-title">Reorder Recommendations</h2>
                    </div>
                    {aiPredictions.reorderSoon?.map((item, idx) => (
                      <div key={idx} style={{ 
                        padding: '1rem', 
                        background: 'var(--bg)', 
                        borderRadius: '8px', 
                        marginBottom: '0.75rem',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center'
                      }}>
                        <div>
                          <div style={{ fontWeight: '600', marginBottom: '0.25rem' }}>{item.name}</div>
                          <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                            Estimated stockout in {item.daysUntilStockout} days
                          </div>
                        </div>
                        <div style={{ textAlign: 'right' }}>
                          <div style={{ fontSize: '1.25rem', fontWeight: '700', color: 'var(--warning)' }}>
                            {item.suggestedOrder} units
                          </div>
                          <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                            Suggested order
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="card">
                    <div className="card-header">
                      <h2 className="card-title">Trending Products</h2>
                    </div>
                    <div className="chart-container" style={{ height: '200px' }}>
                      {aiPredictions.trendingUp?.map((item, idx) => (
                        <div 
                          key={idx} 
                          className="chart-bar" 
                          style={{ 
                            height: `${70 + idx * 15}%`,
                            animationDelay: `${idx * 0.1}s`
                          }}
                        >
                          <div className="chart-label">{item.name.split(' ')[0]}</div>
                          <div style={{
                            position: 'absolute',
                            top: '-1.5rem',
                            left: '50%',
                            transform: 'translateX(-50%)',
                            fontSize: '0.85rem',
                            fontWeight: '600',
                            color: 'var(--secondary)',
                            whiteSpace: 'nowrap'
                          }}>
                            {item.trend}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="card">
                    <div className="card-header">
                      <h2 className="card-title">Cost Optimization Tips</h2>
                    </div>
                    {aiPredictions.costOptimization?.map((item, idx) => (
                      <div key={idx} style={{ 
                        padding: '1rem', 
                        background: 'rgba(156, 163, 175, 0.1)', 
                        borderRadius: '8px', 
                        marginBottom: '0.75rem',
                        border: '1px solid rgba(156, 163, 175, 0.3)'
                      }}>
                        <div style={{ fontWeight: '600', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                          <TrendingUp size={18} style={{ color: '#9ca3af' }} />
                          {item.name}
                        </div>
                        <div style={{ fontSize: '0.95rem', color: 'var(--text)' }}>
                          {item.suggestion}
                        </div>
                      </div>
                    ))}
                  </div>
                </>
              ) : (
                <div className="empty-state">
                  <Brain className="empty-icon" />
                  <h3>No predictions available</h3>
                  <p>Click "Refresh Predictions" to analyze your inventory</p>
                </div>
              )}
            </>
          )}

          {/* Alerts Tab */}
          {activeTab === 'alerts' && (
            <>
              <div className="header">
                <h1 className="page-title">Stock Alerts</h1>
              </div>

              <div className="card">
                <div className="card-header">
                  <h2 className="card-title">Low Stock Notifications</h2>
                </div>
                {inventory.filter(item => item.quantity <= item.minStock).length === 0 ? (
                  <div className="empty-state">
                    <Package className="empty-icon" />
                    <h3>All stocks are healthy!</h3>
                    <p>No products need immediate attention</p>
                  </div>
                ) : (
                  inventory.filter(item => item.quantity <= item.minStock).map(item => (
                    <div key={item.id} className="alert-item">
                      <AlertCircle className="alert-icon" size={24} />
                      <div className="alert-content">
                        <div className="alert-title">{item.name}</div>
                        <div className="alert-message">
                          Current stock: {item.quantity} units (Minimum: {item.minStock})
                          <br />
                          Supplier: {item.supplier}
                        </div>
                      </div>
                      <button className="whatsapp-btn" onClick={() => sendWhatsAppAlert(item)}>
                        <MessageCircle size={18} />
                        <span>Send Alert</span>
                      </button>
                    </div>
                  ))
                )}
              </div>
            </>
          )}
        </main>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2 className="modal-title">
                {modalType === 'product' ? 'Add New Product' : 'Add New Supplier'}
              </h2>
              <button className="action-btn" onClick={() => setShowModal(false)}>
                ✕
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              {modalType === 'product' ? (
                <>
                  <div className="form-group">
                    <label>Product Name</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      style={{ paddingLeft: '1rem' }}
                    />
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label>SKU</label>
                      <input
                        type="text"
                        required
                        value={formData.sku}
                        onChange={(e) => setFormData({ ...formData, sku: e.target.value })}
                        style={{ paddingLeft: '1rem' }}
                      />
                    </div>
                    <div className="form-group">
                      <label>Category</label>
                      <input
                        type="text"
                        required
                        value={formData.category}
                        onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                        style={{ paddingLeft: '1rem' }}
                      />
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label>Quantity</label>
                      <input
                        type="number"
                        required
                        value={formData.quantity}
                        onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                        style={{ paddingLeft: '1rem' }}
                      />
                    </div>
                    <div className="form-group">
                      <label>Min Stock</label>
                      <input
                        type="number"
                        required
                        value={formData.minStock}
                        onChange={(e) => setFormData({ ...formData, minStock: e.target.value })}
                        style={{ paddingLeft: '1rem' }}
                      />
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label>Price ($)</label>
                      <input
                        type="number"
                        step="0.01"
                        required
                        value={formData.price}
                        onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                        style={{ paddingLeft: '1rem' }}
                      />
                    </div>
                    <div className="form-group">
                      <label>Supplier</label>
                      <select
                        required
                        value={formData.supplier}
                        onChange={(e) => setFormData({ ...formData, supplier: e.target.value })}
                        style={{ paddingLeft: '1rem' }}
                      >
                        <option value="">Select supplier</option>
                        {suppliers.map(s => (
                          <option key={s.id} value={s.name}>{s.name}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                </>
              ) : (
                <>
                  <div className="form-group">
                    <label>Supplier Name</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      style={{ paddingLeft: '1rem' }}
                    />
                  </div>

                  <div className="form-group">
                    <label>Phone Number</label>
                    <input
                      type="tel"
                      required
                      placeholder="+1-555-0123"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      style={{ paddingLeft: '1rem' }}
                    />
                  </div>

                  <div className="form-group">
                    <label>Email</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      style={{ paddingLeft: '1rem' }}
                    />
                  </div>
                </>
              )}

              <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
                <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)} style={{ flex: 1 }}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>
                  {modalType === 'product' ? 'Add Product' : 'Add Supplier'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
