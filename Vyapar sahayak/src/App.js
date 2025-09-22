import React, { useState, useRef, useEffect } from "react";
import {
  IndianRupee,
  Download,
  Printer,
  PlusCircle,
  Trash2,
  ShoppingCart,
  Languages,
  History,
  Eye,
  FilePlus,
  AlertTriangle,
} from "lucide-react";

// Custom WhatsApp Icon
const WhatsAppIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="currentColor"
  >
    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.894 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.371-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.5-.669-.51l-.57-.01c-.198 0-.52.074-.792.372-.272.296-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.289.173-1.413z" />
  </svg>
);

// Translations Object
const translations = {
  en: {
    mainTitle: "Vyapar Sahayak",
    subtitle: "Your Digital Business Assistant",
    formTitle: "Fill Receipt Details",
    businessInfo: "Your Business Info",
    businessName: "Your Business Name",
    phone: "Phone Number",
    email: "Email Address",
    address: "Business Address",
    logoUrl: "Logo Image URL (Optional)",
    customerInfo: "Customer Info",
    customerName: "Customer Name",
    customerPhone: "Customer Phone No.",
    receiptInfo: "Receipt Info",
    receiptNo: "Receipt No.",
    date: "Date",
    items: "Items",
    itemDescription: "Item Description",
    quantity: "Qty",
    price: "Price",
    addItem: "Add Item",
    totalGstRate: "Total GST Rate (%)",
    paymentStatus: "Payment Status",
    paid: "Paid",
    unpaid: "Unpaid",
    notes: "Notes",
    notesPlaceholder: "Thank you for your business!",
    saveAndPreview: "Save & Preview Receipt",
    newBill: "Start New Bill",
    preview: "Preview",
    receiptGenerated: "Your generated receipt will appear here.",
    fillAndGenerate: 'Fill in the details and click "Save & Preview".',
    billTo: "Bill To:",
    receipt: "Receipt",
    description: "Description",
    unitPrice: "Unit Price",
    total: "Total",
    subtotal: "Subtotal",
    totalAmount: "Total Amount",
    signature: "Signature / Stamp:",
    downloadPdf: "Download PDF",
    print: "Print",
    shareWhatsApp: "Share on WhatsApp",
    switchToHindi: "हिंदी में बदलें",
    transactionHistory: "Transaction History",
    noHistory: "No transactions saved yet.",
    view: "View",
    clearHistory: "Clear History",
    confirmClear:
      "Are you sure you want to delete all transaction history? This cannot be undone.",
    invalidPhone:
      "Please enter a valid 10-digit customer phone number to share on WhatsApp.",
  },
  hi: {
    mainTitle: "व्यापार सहायक",
    subtitle: "आपका डिजिटल व्यापार सहायक",
    formTitle: "रसीद की जानकारी भरें",
    businessInfo: "आपकी दुकान की जानकारी",
    businessName: "आपकी दुकान का नाम",
    phone: "फ़ोन नंबर",
    email: "ईमेल",
    address: "दुकान का पता",
    logoUrl: "लोगो इमेज URL (वैकल्पिक)",
    customerInfo: "ग्राहक की जानकारी",
    customerName: "ग्राहक का नाम",
    customerPhone: "ग्राहक का फ़ोन नंबर",
    receiptInfo: "रसीद जानकारी",
    receiptNo: "रसीद नंबर",
    date: "दिनांक",
    items: "सामान (Items)",
    itemDescription: "सामान का विवरण",
    quantity: "मात्रा",
    price: "कीमत",
    addItem: "और सामान जोड़ें",
    totalGstRate: "कुल GST रेट (%)",
    paymentStatus: "पेमेंट स्टेटस",
    paid: "Paid (भुगतान हो गया)",
    unpaid: "Unpaid (बकाया)",
    notes: "नोट्स",
    notesPlaceholder: "धन्यवाद! कृपया फिर पधारें।",
    saveAndPreview: "सहेजें और प्रीव्यू देखें",
    newBill: "नया बिल शुरू करें",
    preview: "प्रीव्यू",
    receiptGenerated: "आपकी रसीद यहाँ दिखेगी।",
    fillAndGenerate:
      "जानकारी भरें और 'सहेजें और प्रीव्यू देखें' पर क्लिक करें।",
    billTo: "बिल भेजें (Bill To):",
    receipt: "रसीद",
    description: "विवरण",
    unitPrice: "कीमत",
    total: "कुल",
    subtotal: "Subtotal",
    totalAmount: "कुल (Total)",
    signature: "हस्ताक्षर / मोहर:",
    downloadPdf: "PDF डाउनलोड करें",
    print: "प्रिंट करें",
    shareWhatsApp: "WhatsApp पर भेजें",
    switchToEnglish: "Switch to English",
    transactionHistory: "लेन-देन का इतिहास",
    noHistory: "अभी तक कोई लेन-देन नहीं सहेजा गया है।",
    view: "देखें",
    clearHistory: "इतिहास साफ़ करें",
    confirmClear:
      "क्या आप वाकई सभी लेन-देन का इतिहास हटाना चाहते हैं? इसे पूर्ववत नहीं किया जा सकता।",
    invalidPhone:
      "WhatsApp पर भेजने के लिए कृपया ग्राहक का 10 अंकों का मान्य फ़ोन नंबर दर्ज करें।",
  },
};

// Main App Component
const App = () => {
  const [language, setLanguage] = useState("en");
  const t = translations[language];

  const [businessDetails, setBusinessDetails] = useState(
    () =>
      JSON.parse(localStorage.getItem("businessDetails")) || {
        name: "Your Business Name",
        address: "123, Market Road, City, State, 12345",
        phone: "+91 98765 43210",
        email: "contact@yourbusiness.com",
        logo: "",
      }
  );
  const [transactionHistory, setTransactionHistory] = useState(
    () => JSON.parse(localStorage.getItem("transactionHistory")) || []
  );

  const [customerDetails, setCustomerDetails] = useState({
    name: "",
    phone: "",
  });
  const [receiptDetails, setReceiptDetails] = useState({
    receiptNo: `BILL-${new Date().getTime()}`,
    date: new Date().toISOString().split("T")[0],
    paymentStatus: "Paid",
  });
  const [items, setItems] = useState([
    { id: 1, description: "", quantity: 1, price: 0.0 },
  ]);
  const [taxRate, setTaxRate] = useState(18);
  const [notes, setNotes] = useState(t.notesPlaceholder);
  const [activeReceipt, setActiveReceipt] = useState(null);
  const [showConfirm, setShowConfirm] = useState(false);

  const receiptPreviewRef = useRef(null);
  const isInitialMount = useRef(true);

  useEffect(() => {
    if (isInitialMount.current) {
      isInitialMount.current = false;
    } else {
      localStorage.setItem("businessDetails", JSON.stringify(businessDetails));
      localStorage.setItem(
        "transactionHistory",
        JSON.stringify(transactionHistory)
      );
    }
  }, [businessDetails, transactionHistory]);

  useEffect(() => {
    setNotes(t.notesPlaceholder);
  }, [language, t.notesPlaceholder]);

  const toggleLanguage = () =>
    setLanguage((prevLang) => (prevLang === "en" ? "hi" : "en"));

  const handleCustomerChange = (e) =>
    setCustomerDetails({ ...customerDetails, [e.target.name]: e.target.value });

  const handleItemChange = (id, e) => {
    const newItems = items.map((item) => {
      if (item.id === id) {
        const { name, value } = e.target;
        const parsedValue =
          name === "quantity" || name === "price"
            ? parseFloat(value) || 0
            : value;
        return { ...item, [name]: parsedValue };
      }
      return item;
    });
    setItems(newItems);
  };

  const handleAddItem = () => {
    const newItemId =
      items.length > 0 ? Math.max(...items.map((i) => i.id)) + 1 : 1;
    setItems([
      ...items,
      { id: newItemId, description: "", quantity: 1, price: 0.0 },
    ]);
  };

  const handleRemoveItem = (id) =>
    setItems(items.filter((item) => item.id !== id));

  const subtotal = items.reduce(
    (acc, item) => acc + item.quantity * item.price,
    0
  );
  const cgstAmount = (subtotal * (taxRate / 2)) / 100;
  const sgstAmount = (subtotal * (taxRate / 2)) / 100;
  const total = subtotal + cgstAmount + sgstAmount;

  const saveAndPreviewReceipt = () => {
    if (
      !businessDetails.name ||
      !customerDetails.name ||
      items.some((i) => !i.description || i.quantity <= 0 || i.price < 0)
    ) {
      return;
    }
    const currentReceiptData = {
      businessDetails: { ...businessDetails },
      customerDetails: { ...customerDetails },
      receiptDetails: { ...receiptDetails },
      items: [...items],
      taxRate,
      notes,
      subtotal,
      cgstAmount,
      sgstAmount,
      total,
    };
    setTransactionHistory((prevHistory) => [
      currentReceiptData,
      ...prevHistory,
    ]);
    setActiveReceipt(currentReceiptData);
  };

  const startNewBill = () => {
    setActiveReceipt(null);
    setCustomerDetails({ name: "", phone: "" });
    setItems([{ id: 1, description: "", quantity: 1, price: 0.0 }]);
    setReceiptDetails({
      receiptNo: `BILL-${new Date().getTime()}`,
      date: new Date().toISOString().split("T")[0],
      paymentStatus: "Paid",
    });
  };

  const viewHistoricReceipt = (receiptData) => {
    setActiveReceipt(receiptData);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleClearHistory = () => {
    setTransactionHistory([]);
    setShowConfirm(false);
  };

  const downloadPdf = () => {
    const input = receiptPreviewRef.current;
    const { jsPDF } = window.jspdf;
    const html2canvas = window.html2canvas;
    html2canvas(input, { scale: 3, backgroundColor: null }).then((canvas) => {
      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF("p", "mm", "a4");
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
      pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
      pdf.save(`receipt-${activeReceipt.receiptDetails.receiptNo}.pdf`);
    });
  };

  const printReceipt = () => {
    const input = receiptPreviewRef.current;
    const html2canvas = window.html2canvas;
    html2canvas(input, { scale: 3, backgroundColor: null }).then((canvas) => {
      const iframe = document.createElement("iframe");
      iframe.style.position = "absolute";
      iframe.style.width = "0";
      iframe.style.height = "0";
      iframe.style.border = "0";
      document.body.appendChild(iframe);
      const doc = iframe.contentWindow.document;
      doc.open();
      doc.write(
        `<html><head><title>Print Receipt</title></head><body><img src="${canvas.toDataURL(
          "image/png"
        )}" style="width: 100%;" /></body></html>`
      );
      doc.close();
      iframe.contentWindow.focus();
      iframe.contentWindow.print();
      setTimeout(() => {
        document.body.removeChild(iframe);
      }, 1000);
    });
  };

  const shareOnWhatsApp = () => {
    const phone = activeReceipt.customerDetails.phone.replace(/\D/g, "");
    if (phone.length < 10) {
      alert(t.invalidPhone);
      return;
    }
    const phoneNumber = phone.length === 10 ? `91${phone}` : phone;

    let message = `*--- ${activeReceipt.businessDetails.name} ---*\n\n`;
    message += `*${t.receiptNo}:* ${activeReceipt.receiptDetails.receiptNo}\n`;
    message += `*${t.date}:* ${new Date(
      activeReceipt.receiptDetails.date
    ).toLocaleDateString("en-IN")}\n\n`;
    message += `*${t.billTo}* ${activeReceipt.customerDetails.name}\n\n`;
    message += `*${t.items}:*\n`;
    activeReceipt.items.forEach((item) => {
      message += `- ${item.description} (Qty: ${item.quantity}) - ₹${(
        item.quantity * item.price
      ).toFixed(2)}\n`;
    });
    message += `\n*${t.subtotal}:* ₹${activeReceipt.subtotal.toFixed(2)}\n`;
    message += `*Total Tax (GST):* ₹${(
      activeReceipt.cgstAmount + activeReceipt.sgstAmount
    ).toFixed(2)}\n`;
    message += `*${t.totalAmount}:* *₹${activeReceipt.total.toFixed(2)}*\n\n`;
    message += `*Status:* ${activeReceipt.receiptDetails.paymentStatus}\n\n`;
    message += `${activeReceipt.notes}`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
    window.open(whatsappUrl, "_blank");
  };

  const ReceiptPreview = ({ receiptData }) => {
    if (!receiptData) return null;
    const {
      businessDetails,
      customerDetails,
      receiptDetails,
      items,
      taxRate,
      notes,
      subtotal,
      cgstAmount,
      sgstAmount,
      total,
    } = receiptData;

    return (
      <div>
        <div
          ref={receiptPreviewRef}
          className="p-6 md:p-8 bg-white rounded-md relative overflow-hidden border-2 border-dashed border-gray-300"
        >
          <div
            className={`absolute top-8 right-8 text-3xl font-bold uppercase transform rotate-12 border-4 p-2 rounded-lg ${
              receiptDetails.paymentStatus === "Paid"
                ? "text-green-600 border-green-600"
                : "text-red-600 border-red-600"
            }`}
          >
            {receiptDetails.paymentStatus}
          </div>
          <header className="flex justify-between items-start pb-4 border-b-2 border-gray-200">
            <div className="flex items-center gap-4">
              {businessDetails.logo ? (
                <img
                  src={businessDetails.logo}
                  alt="Logo"
                  className="w-16 h-16 rounded-full object-cover"
                  onError={(e) => (e.target.style.display = "none")}
                />
              ) : (
                <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center">
                  <ShoppingCart className="text-orange-500" size={32} />
                </div>
              )}
              <div>
                <h1 className="text-2xl md:text-3xl font-bold text-gray-800">
                  {businessDetails.name}
                </h1>
                <p className="text-gray-500 text-xs md:text-sm">
                  {businessDetails.address}
                </p>
                <p className="text-gray-500 text-xs md:text-sm">
                  {businessDetails.phone} | {businessDetails.email}
                </p>
              </div>
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-400 uppercase">
              {t.receipt}
            </h2>
          </header>
          <section className="flex justify-between my-4 text-sm md:text-base">
            <div>
              <h3 className="font-semibold text-gray-700">{t.billTo}</h3>
              <p className="text-gray-600">{customerDetails.name}</p>
              {customerDetails.phone && (
                <p className="text-gray-500 text-xs">{customerDetails.phone}</p>
              )}
            </div>
            <div className="text-right">
              <p className="text-gray-600">
                <span className="font-semibold">{t.receiptNo}:</span>{" "}
                {receiptDetails.receiptNo}
              </p>
              <p className="text-gray-600">
                <span className="font-semibold">{t.date}:</span>{" "}
                {new Date(receiptDetails.date).toLocaleDateString("en-IN")}
              </p>
            </div>
          </section>
          <section>
            <table className="w-full text-left text-sm md:text-base">
              <thead>
                <tr className="bg-orange-100 text-orange-800 uppercase text-xs">
                  <th className="p-2 rounded-l-lg">{t.description}</th>
                  <th className="p-2 text-center">{t.quantity}</th>
                  <th className="p-2 text-right">{t.unitPrice}</th>
                  <th className="p-2 text-right rounded-r-lg">{t.total}</th>
                </tr>
              </thead>
              <tbody>
                {items.map((item) => (
                  <tr key={item.id} className="border-b border-gray-100">
                    <td className="p-2">{item.description}</td>
                    <td className="p-2 text-center">{item.quantity}</td>
                    <td className="p-2 text-right flex justify-end items-center">
                      <IndianRupee size={12} className="mr-1" />
                      {item.price.toFixed(2)}
                    </td>
                    <td className="p-2 text-right flex justify-end items-center">
                      <IndianRupee size={12} className="mr-1" />
                      {(item.quantity * item.price).toFixed(2)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
          <section className="flex justify-end mt-4">
            <div className="w-full max-w-sm text-gray-700 text-sm md:text-base">
              <div className="flex justify-between py-1">
                <span className="text-gray-500">{t.subtotal}</span>
                <span className="flex items-center">
                  <IndianRupee size={12} className="mr-1" />
                  {subtotal.toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-gray-500">CGST ({taxRate / 2}%)</span>
                <span className="flex items-center">
                  <IndianRupee size={12} className="mr-1" />
                  {cgstAmount.toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between py-1 border-b border-gray-200">
                <span className="text-gray-500">SGST ({taxRate / 2}%)</span>
                <span className="flex items-center">
                  <IndianRupee size={12} className="mr-1" />
                  {sgstAmount.toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between py-2 font-bold text-lg md:text-xl bg-orange-100 text-orange-800 my-2 px-2 rounded-lg">
                <span>{t.totalAmount}</span>
                <span className="flex items-center">
                  <IndianRupee size={16} className="mr-1" />
                  {total.toFixed(2)}
                </span>
              </div>
            </div>
          </section>
          <footer className="mt-6 pt-4 border-t border-gray-200 text-xs md:text-sm">
            <p className="text-gray-500 text-center mb-4">{notes}</p>
            <p className="text-gray-500 mt-4">
              {t.signature} _________________________
            </p>
          </footer>
        </div>
        <div className="mt-6 flex flex-wrap justify-center gap-4">
          <button
            onClick={downloadPdf}
            className="flex items-center bg-green-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-green-700 transition-colors"
          >
            <Download size={18} className="mr-2" /> {t.downloadPdf}
          </button>
          <button
            onClick={printReceipt}
            className="flex items-center bg-gray-700 text-white font-bold py-2 px-4 rounded-lg hover:bg-gray-800 transition-colors"
          >
            <Printer size={18} className="mr-2" /> {t.print}
          </button>
          <button
            onClick={shareOnWhatsApp}
            className="flex items-center bg-green-500 text-white font-bold py-2 px-4 rounded-lg hover:bg-green-600 transition-colors gap-2"
          >
            <WhatsAppIcon /> {t.shareWhatsApp}
          </button>
          <button
            onClick={startNewBill}
            className="flex items-center bg-blue-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors"
          >
            <FilePlus size={18} className="mr-2" /> {t.newBill}
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="bg-orange-50 min-h-screen font-sans relative">
      <button
        onClick={toggleLanguage}
        className="absolute top-4 right-4 bg-white border border-orange-300 text-orange-600 font-semibold py-2 px-4 rounded-lg shadow-sm hover:bg-orange-100 transition-colors flex items-center gap-2 z-10"
      >
        <Languages size={20} />{" "}
        {language === "en" ? t.switchToHindi : t.switchToEnglish}
      </button>
      <div className="container mx-auto p-4 lg:p-8">
        <header className="text-center mb-8 pt-12">
          <h1 className="text-4xl font-bold text-orange-800">{t.mainTitle}</h1>
          <p className="text-gray-600 mt-2">{t.subtitle}</p>
        </header>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <div className="bg-white p-6 rounded-lg shadow-lg border border-orange-200">
            <h2 className="text-2xl font-semibold mb-6 text-gray-700 border-b-2 border-orange-200 pb-3">
              {t.formTitle}
            </h2>
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-gray-600 mb-3">
                {t.businessInfo}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  name="name"
                  value={businessDetails.name}
                  onChange={(e) =>
                    setBusinessDetails({
                      ...businessDetails,
                      name: e.target.value,
                    })
                  }
                  placeholder={t.businessName}
                  className="p-2 border rounded-md focus:ring-2 focus:ring-orange-500"
                />
                <input
                  type="text"
                  name="phone"
                  value={businessDetails.phone}
                  onChange={(e) =>
                    setBusinessDetails({
                      ...businessDetails,
                      phone: e.target.value,
                    })
                  }
                  placeholder={t.phone}
                  className="p-2 border rounded-md focus:ring-2 focus:ring-orange-500"
                />
                <input
                  type="email"
                  name="email"
                  value={businessDetails.email}
                  onChange={(e) =>
                    setBusinessDetails({
                      ...businessDetails,
                      email: e.target.value,
                    })
                  }
                  placeholder={t.email}
                  className="p-2 border rounded-md focus:ring-2 focus:ring-orange-500 sm:col-span-2"
                />
                <textarea
                  name="address"
                  value={businessDetails.address}
                  onChange={(e) =>
                    setBusinessDetails({
                      ...businessDetails,
                      address: e.target.value,
                    })
                  }
                  placeholder={t.address}
                  className="p-2 border rounded-md focus:ring-2 focus:ring-orange-500 sm:col-span-2"
                  rows="2"
                ></textarea>
                <input
                  type="text"
                  name="logo"
                  value={businessDetails.logo}
                  onChange={(e) =>
                    setBusinessDetails({
                      ...businessDetails,
                      logo: e.target.value,
                    })
                  }
                  placeholder={t.logoUrl}
                  className="p-2 border rounded-md focus:ring-2 focus:ring-orange-500 sm:col-span-2"
                />
              </div>
            </div>
            <div className="mb-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <h3 className="text-lg font-semibold text-gray-600 mb-3">
                  {t.customerInfo}
                </h3>
                <input
                  type="text"
                  name="name"
                  value={customerDetails.name}
                  onChange={handleCustomerChange}
                  placeholder={t.customerName}
                  className="p-2 border rounded-md w-full focus:ring-2 focus:ring-orange-500"
                />
                <input
                  type="tel"
                  name="phone"
                  value={customerDetails.phone}
                  onChange={handleCustomerChange}
                  placeholder={t.customerPhone}
                  className="p-2 border rounded-md w-full mt-4 focus:ring-2 focus:ring-orange-500"
                />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-600 mb-3">
                  {t.receiptInfo}
                </h3>
                <input
                  type="text"
                  name="receiptNo"
                  value={receiptDetails.receiptNo}
                  onChange={(e) =>
                    setReceiptDetails({
                      ...receiptDetails,
                      receiptNo: e.target.value,
                    })
                  }
                  placeholder={t.receiptNo}
                  className="p-2 border rounded-md w-full mb-2 focus:ring-2 focus:ring-orange-500"
                />
                <input
                  type="date"
                  name="date"
                  value={receiptDetails.date}
                  onChange={(e) =>
                    setReceiptDetails({
                      ...receiptDetails,
                      date: e.target.value,
                    })
                  }
                  className="p-2 border rounded-md w-full focus:ring-2 focus:ring-orange-500"
                />
              </div>
            </div>
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-gray-600 mb-3">
                {t.items}
              </h3>
              {items.map((item) => (
                <div
                  key={item.id}
                  className="grid grid-cols-12 gap-2 mb-2 items-center"
                >
                  <input
                    type="text"
                    name="description"
                    value={item.description}
                    onChange={(e) => handleItemChange(item.id, e)}
                    placeholder={t.itemDescription}
                    className="col-span-5 p-2 border rounded-md focus:ring-2 focus:ring-orange-500"
                  />
                  <input
                    type="number"
                    name="quantity"
                    value={item.quantity}
                    onChange={(e) => handleItemChange(item.id, e)}
                    placeholder={t.quantity}
                    className="col-span-2 p-2 border rounded-md focus:ring-2 focus:ring-orange-500"
                    min="1"
                  />
                  <input
                    type="number"
                    name="price"
                    value={item.price}
                    onChange={(e) => handleItemChange(item.id, e)}
                    placeholder={t.price}
                    className="col-span-3 p-2 border rounded-md focus:ring-2 focus:ring-orange-500"
                    step="0.01"
                    min="0"
                  />
                  <button
                    onClick={() => handleRemoveItem(item.id)}
                    className="col-span-2 text-red-500 hover:text-red-700 transition-colors flex justify-center items-center"
                  >
                    <Trash2 size={20} />
                  </button>
                </div>
              ))}
              <button
                onClick={handleAddItem}
                className="mt-2 flex items-center text-green-600 hover:text-green-800 font-semibold transition-colors"
              >
                <PlusCircle size={20} className="mr-2" /> {t.addItem}
              </button>
            </div>
            <div className="mb-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-gray-600 mb-1">
                  {t.totalGstRate}
                </label>
                <input
                  type="number"
                  value={taxRate}
                  onChange={(e) => setTaxRate(parseFloat(e.target.value) || 0)}
                  className="p-2 border rounded-md w-full focus:ring-2 focus:ring-orange-500"
                />
              </div>
              <div>
                <label className="block text-gray-600 mb-1">
                  {t.paymentStatus}
                </label>
                <select
                  name="paymentStatus"
                  value={receiptDetails.paymentStatus}
                  onChange={(e) =>
                    setReceiptDetails({
                      ...receiptDetails,
                      paymentStatus: e.target.value,
                    })
                  }
                  className="p-2 border rounded-md w-full bg-white focus:ring-2 focus:ring-orange-500"
                >
                  <option value="Paid">{t.paid}</option>
                  <option value="Unpaid">{t.unpaid}</option>
                </select>
              </div>
              <div className="sm:col-span-2">
                <label className="block text-gray-600 mb-1">{t.notes}</label>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder={t.notesPlaceholder}
                  className="p-2 border rounded-md w-full focus:ring-2 focus:ring-orange-500"
                  rows="1"
                ></textarea>
              </div>
            </div>
            <button
              onClick={saveAndPreviewReceipt}
              disabled={activeReceipt !== null}
              className="w-full bg-orange-500 text-white font-bold py-3 px-4 rounded-lg hover:bg-orange-600 transition-all transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-orange-300 shadow-lg disabled:bg-gray-400 disabled:cursor-not-allowed disabled:scale-100"
            >
              {t.saveAndPreview}
            </button>
          </div>
          <div className="bg-white p-2 rounded-lg shadow-lg border border-orange-200">
            <h2 className="text-2xl font-semibold mb-4 text-gray-700 border-b-2 border-orange-200 pb-3 text-center">
              {t.preview}
            </h2>
            {activeReceipt ? (
              <ReceiptPreview receiptData={activeReceipt} />
            ) : (
              <div className="text-center text-gray-500 flex flex-col items-center justify-center h-full p-8 bg-orange-50 rounded-lg">
                <p className="text-lg">{t.receiptGenerated}</p>
                <p className="mt-2 text-sm">{t.fillAndGenerate}</p>
              </div>
            )}
          </div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-lg border border-orange-200">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-semibold text-gray-700 flex items-center gap-3">
              <History /> {t.transactionHistory}
            </h2>
            {transactionHistory.length > 0 && (
              <button
                onClick={() => setShowConfirm(true)}
                className="flex items-center gap-2 text-sm text-red-500 hover:text-red-700 font-semibold"
              >
                <Trash2 size={16} /> {t.clearHistory}
              </button>
            )}
          </div>
          <div className="max-h-96 overflow-y-auto">
            {transactionHistory.length > 0 ? (
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-gray-100 text-gray-600 uppercase text-sm">
                    <th className="p-3">{t.date}</th>
                    <th className="p-3">{t.receiptNo}</th>
                    <th className="p-3">{t.customerName}</th>
                    <th className="p-3 text-right">{t.totalAmount}</th>
                    <th className="p-3 text-center">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {transactionHistory.map((receipt, index) => (
                    <tr
                      key={index}
                      className="border-b border-gray-100 hover:bg-orange-50"
                    >
                      <td className="p-3">
                        {new Date(
                          receipt.receiptDetails.date
                        ).toLocaleDateString("en-IN")}
                      </td>
                      <td className="p-3">
                        {receipt.receiptDetails.receiptNo}
                      </td>
                      <td className="p-3">{receipt.customerDetails.name}</td>
                      <td className="p-3 text-right flex justify-end items-center">
                        <IndianRupee size={14} className="mr-1" />
                        {receipt.total.toFixed(2)}
                      </td>
                      <td className="p-3 text-center">
                        <button
                          onClick={() => viewHistoricReceipt(receipt)}
                          className="text-blue-600 hover:text-blue-800"
                        >
                          <Eye size={20} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <p className="text-center text-gray-500 py-8">{t.noHistory}</p>
            )}
          </div>
        </div>
      </div>
      {showConfirm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-8 rounded-lg shadow-2xl text-center max-w-sm">
            <AlertTriangle className="mx-auto text-red-500 mb-4" size={48} />
            <h3 className="text-xl font-bold mb-2">Confirm Deletion</h3>
            <p className="text-gray-600 mb-6">{t.confirmClear}</p>
            <div className="flex justify-center gap-4">
              <button
                onClick={() => setShowConfirm(false)}
                className="py-2 px-6 bg-gray-200 rounded-lg hover:bg-gray-300"
              >
                Cancel
              </button>
              <button
                onClick={handleClearHistory}
                className="py-2 px-6 bg-red-600 text-white rounded-lg hover:bg-red-700"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
