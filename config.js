// Translation Configuration
const translations = {
    en: {
        hero: {
            title: "Premium Car Parts",
            subtitle: "Experience the future of automotive parts shopping",
            explore: "Explore Now"
        },
        nav: {
            home: "Home",
            carBrands: "Car Brands",
            parts: "Parts",
            contact: "Contact"
        },
        carBrands: {
            title: "Choose Your Car Brand",
            subtitle: "We provide parts for all car brands",
            bmw: "Original BMW Parts",
            mercedes: "Original Mercedes Parts",
            audi: "Original Audi Parts",
            toyota: "Original Toyota Parts",
            honda: "Original Honda Parts",
            ford: "Original Ford Parts",
            nissan: "Original Nissan Parts",
            hyundai: "Original Hyundai Parts",
            chevrolet: "Original Chevrolet Parts",
            volkswagen: "Original Volkswagen Parts",
            kia: "Original Kia Parts",
            mazda: "Original Mazda Parts"
        },
        parts: {
            title: "Car Parts",
            all: "All Parts",
            engine: "Engine Parts",
            brake: "Brake Parts",
            suspension: "Suspension",
            electrical: "Electrical",
            body: "Body Parts"
        },
        sales: {
            title: "Sales & Customers",
            salesTab: "Sales",
            customersTab: "Customers",
            totalSales: "Total Sales",
            totalOrders: "Total Orders",
            totalCustomers: "Total Customers"
        },
        admin: {
            title: "Admin Panel",
            products: "Products",
            images: "Image Upload",
            orders: "Orders",
            manageProducts: "Manage Products",
            uploadImages: "Upload Images from Device",
            chooseImages: "Choose Images from Device",
            upload: "Upload Images",
            addProduct: "Add Product",
            manageOrders: "Manage Orders"
        },
        productDetails: {
            title: "Product Details",
            addToCart: "Add to Cart"
        },
        cart: {
            title: "Shopping Cart",
            total: "Total",
            clear: "Clear Cart",
            checkout: "Checkout"
        },
        contact: {
            title: "Follow Us"
        },
        footer: {
            about: "About HORUS",
            description: "Premium car parts for modern vehicles. Experience quality, reliability, and innovation.",
            quickLinks: "Quick Links",
            customerService: "Customer Service",
            shipping: "Shipping Info",
            returns: "Returns",
            faq: "FAQ",
            contactInfo: "Contact Info",
            rights: "All rights reserved."
        }
    },
    ar: {
        hero: {
            title: "قطع غيار سيارات مميزة",
            subtitle: "اختبر مستقبل التسوق لقطع غيار السيارات",
            explore: "استكشف الآن"
        },
        nav: {
            home: "الرئيسية",
            carBrands: "أنواع السيارات",
            parts: "قطع الغيار",
            contact: "اتصل بنا"
        },
        carBrands: {
            title: "اختر نوع سيارتك",
            subtitle: "نوفر قطع الغيار لجميع أنواع السيارات",
            bmw: "قطع غيار بي إم دبليو الأصلية",
            mercedes: "قطع غيار مرسيدس الأصلية",
            audi: "قطع غيار أودي الأصلية",
            toyota: "قطع غيار تويوتا الأصلية",
            honda: "قطع غيار هوندا الأصلية",
            ford: "قطع غيار فورد الأصلية",
            nissan: "قطع غيار نيسان الأصلية",
            hyundai: "قطع غيار هيونداي الأصلية",
            chevrolet: "قطع غيار شيفروليه الأصلية",
            volkswagen: "قطع غيار فولكس فاجن الأصلية",
            kia: "قطع غيار كيا الأصلية",
            mazda: "قطع غيار مازدا الأصلية"
        },
        parts: {
            title: "قطع الغيار",
            all: "جميع القطع",
            engine: "قطع المحرك",
            brake: "قطع الفرامل",
            suspension: "نظام التعليق",
            electrical: "الكهرباء",
            body: "قطع الهيكل"
        },
        sales: {
            title: "المبيعات والعملاء",
            salesTab: "المبيعات",
            customersTab: "العملاء",
            totalSales: "إجمالي المبيعات",
            totalOrders: "إجمالي الطلبات",
            totalCustomers: "إجمالي العملاء"
        },
        admin: {
            title: "لوحة الإدارة",
            products: "المنتجات",
            images: "رفع الصور",
            orders: "الطلبات",
            manageProducts: "إدارة المنتجات",
            uploadImages: "رفع الصور من الجهاز",
            chooseImages: "اختر الصور من الجهاز",
            upload: "رفع الصور",
            addProduct: "إضافة منتج",
            manageOrders: "إدارة الطلبات"
        },
        productDetails: {
            title: "تفاصيل المنتج",
            addToCart: "إضافة للسلة"
        },
        cart: {
            title: "سلة التسوق",
            total: "المجموع",
            clear: "مسح السلة",
            checkout: "الدفع"
        },
        contact: {
            title: "تابعنا"
        },
        footer: {
            about: "عن HORUS",
            description: "قطع غيار سيارات مميزة للمركبات الحديثة. اختبر الجودة والموثوقية والابتكار.",
            quickLinks: "روابط سريعة",
            customerService: "خدمة العملاء",
            shipping: "معلومات الشحن",
            returns: "الإرجاع",
            faq: "الأسئلة الشائعة",
            contactInfo: "معلومات الاتصال",
            rights: "جميع الحقوق محفوظة."
        }
    }
};

// Current language
let currentLanguage = 'en';

// Function to change language
function changeLanguage(lang) {
    currentLanguage = lang;
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    
    // Update all elements with data-translate attribute
    document.querySelectorAll('[data-translate]').forEach(element => {
        const key = element.getAttribute('data-translate');
        const keys = key.split('.');
        let translation = translations[lang];
        
        for (const k of keys) {
            translation = translation?.[k];
        }
        
        if (translation) {
            if (element.tagName === 'INPUT' && element.type === 'text') {
                element.placeholder = translation;
            } else {
                element.textContent = translation;
            }
        }
    });
    
    // Save language preference
    localStorage.setItem('preferredLanguage', lang);
}

// Load saved language preference
window.addEventListener('DOMContentLoaded', () => {
    const savedLang = localStorage.getItem('preferredLanguage') || 'en';
    changeLanguage(savedLang);
    
    // Set language selector value
    const langSelect = document.getElementById('languageSelect');
    if (langSelect) {
        langSelect.value = savedLang;
        langSelect.addEventListener('change', (e) => {
            changeLanguage(e.target.value);
        });
    }
});

