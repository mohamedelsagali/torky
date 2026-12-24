const express = require('express');
const fs = require('fs');
const path = require('path');
const { randomUUID } = require('crypto');

const app = express();
const PORT = process.env.PORT || 3000;
const DATA_DIR = path.join(__dirname, 'data');
const DATA_FILE = path.join(DATA_DIR, 'store.json');

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

function createProperties() {
  return [
    {
      id: 'prop_101',
      title: 'شقة فاخرة في حي السلام',
      city: 'جدة',
      district: 'حي السلام',
      type: 'شقة',
      priceMonth: 3200,
      bedrooms: 2,
      bathrooms: 2,
      area: 110,
      rating: 4.9,
      featured: true,
      furnished: true,
      available: '2026-11-15',
      img: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=900&q=80',
      description: 'شقة أنيقة ومجهزة بالكامل مع إطلالة واسعة وموقع مميز بالقرب من الخدمات التجارية.',
      landlord: 'أمانة العقارات',
      contact: '+966500123456'
    },
    {
      id: 'prop_102',
      title: 'فيلا عائلية مع حديقة',
      city: 'الرياض',
      district: 'النخيل',
      type: 'فيلا',
      priceMonth: 7600,
      bedrooms: 5,
      bathrooms: 4,
      area: 380,
      rating: 4.8,
      featured: true,
      furnished: false,
      available: '2026-12-01',
      img: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=900&q=80',
      description: 'فيلا عائلية مميزة بمساحة واسعة وملحق خارجي، مناسبة للعيش العائلي والراحة.',
      landlord: 'دار المدى',
      contact: '+966555321987'
    },
    {
      id: 'prop_103',
      title: 'غرفة مفروشة في مركز المدينة',
      city: 'دبي',
      district: 'ديرة',
      type: 'غرفة',
      priceMonth: 1800,
      bedrooms: 1,
      bathrooms: 1,
      area: 55,
      rating: 4.7,
      featured: false,
      furnished: true,
      available: '2026-11-10',
      img: 'https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=900&q=80',
      description: 'غرفة حديثة ومريحة مع خدمات مشتركة وموقع استراتيجي بالقرب من المحال ومراكز النقل.',
      landlord: 'مستأجرات الخليج',
      contact: '+971500987654'
    },
    {
      id: 'prop_104',
      title: 'شقة عصرية في حي السليمانية',
      city: 'الرياض',
      district: 'السليمانية',
      type: 'شقة',
      priceMonth: 4100,
      bedrooms: 3,
      bathrooms: 2,
      area: 150,
      rating: 4.9,
      featured: true,
      furnished: true,
      available: '2026-11-25',
      img: 'https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=900&q=80',
      description: 'موقع ممتاز، شقة عصرية ذات تصميم داخلي فخم ومواصفات حديثة في قلب المدينة.',
      landlord: 'أصالة العقار',
      contact: '+966544456789'
    },
    {
      id: 'prop_105',
      title: 'استوديو أنيق في حي المطار',
      city: 'جدة',
      district: 'حي المطار',
      type: 'استوديو',
      priceMonth: 2300,
      bedrooms: 1,
      bathrooms: 1,
      area: 65,
      rating: 4.6,
      featured: false,
      furnished: true,
      available: '2026-11-20',
      img: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80',
      description: 'استوديو مريح ومجهز بالكامل بأسعار مناسبة للباحثين عن تشكيلة عملية وملائمة.',
      landlord: 'النجمة العقارية',
      contact: '+966500234567'
    },
    {
      id: 'prop_106',
      title: 'دورين فاخر في حي الروضة',
      city: 'دبي',
      district: 'الروضة',
      type: 'دورين',
      priceMonth: 6900,
      bedrooms: 4,
      bathrooms: 3,
      area: 260,
      rating: 5,
      featured: true,
      furnished: false,
      available: '2026-12-05',
      img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80',
      description: 'منزل راقٍ ومناسب للعائلات مع غرف واسعة، منطقة هادئة، وملحقات داخلية مناسبة.',
      landlord: 'قمة السكن',
      contact: '+971500112233'
    }
  ];
}

function buildDefaultData() {
  const now = new Date().toISOString();

  return {
    properties: createProperties(),
    contacts: [],
    activities: [
      { id: 'act_1', text: 'تم إضافة عقار جديد في جدة', time: now },
      { id: 'act_2', text: 'استفسار جديد من عميل بالرياض', time: now }
    ]
  };
}

function readStore() {
  if (!fs.existsSync(DATA_FILE)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
    fs.writeFileSync(DATA_FILE, JSON.stringify(buildDefaultData(), null, 2));
    return buildDefaultData();
  }

  try {
    const raw = fs.readFileSync(DATA_FILE, 'utf8');
    if (!raw.trim()) {
      const defaultData = buildDefaultData();
      fs.writeFileSync(DATA_FILE, JSON.stringify(defaultData, null, 2));
      return defaultData;
    }

    const parsed = JSON.parse(raw);
    return {
      properties: Array.isArray(parsed.properties) ? parsed.properties : createProperties(),
      contacts: Array.isArray(parsed.contacts) ? parsed.contacts : [],
      activities: Array.isArray(parsed.activities) ? parsed.activities : []
    };
  } catch (error) {
    const defaultData = buildDefaultData();
    fs.writeFileSync(DATA_FILE, JSON.stringify(defaultData, null, 2));
    return defaultData;
  }
}

function saveStore(store) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(store, null, 2));
}

function addActivity(store, text) {
  const item = { id: randomUUID(), text, time: new Date().toISOString() };
  store.activities.unshift(item);
  store.activities = store.activities.slice(0, 10);
}

function getSummary(store) {
  const totalProperties = store.properties.length;
  const featured = store.properties.filter((item) => item.featured).length;
  const totalListings = store.properties.reduce((sum, item) => sum + item.priceMonth, 0);
  const avgPrice = totalProperties ? Math.round(totalListings / totalProperties) : 0;

  return {
    totalProperties,
    featured,
    avgPrice,
    cities: new Set(store.properties.map((item) => item.city)).size,
    totalLeads: store.contacts.length
  };
}

app.get('/api/health', (req, res) => {
  res.json({ success: true, message: 'الخادم يعمل بنجاح', timestamp: new Date().toISOString() });
});

app.get('/api/stats', (req, res) => {
  const store = readStore();
  res.json({ success: true, data: getSummary(store) });
});

app.get('/api/properties', (req, res) => {
  const store = readStore();
  const { city, type, minPrice, maxPrice, furnished } = req.query;

  let results = [...store.properties];

  if (city && city !== 'all') {
    results = results.filter((item) => item.city === city);
  }

  if (type && type !== 'all') {
    results = results.filter((item) => item.type === type);
  }

  if (minPrice) {
    results = results.filter((item) => item.priceMonth >= Number(minPrice));
  }

  if (maxPrice) {
    results = results.filter((item) => item.priceMonth <= Number(maxPrice));
  }

  if (furnished === 'true') {
    results = results.filter((item) => item.furnished);
  }

  res.json({ success: true, data: results });
});

app.post('/api/contact', (req, res) => {
  const store = readStore();
  const { name, email, phone, city, budget, message, propertyId } = req.body;

  if (!name || !email || !phone) {
    return res.status(400).json({ success: false, message: 'يرجى إدخال الاسم والبريد الإلكتروني والهاتف' });
  }

  const contact = {
    id: randomUUID(),
    name,
    email,
    phone,
    city: city || 'غير محدد',
    budget: budget || 'غير محدد',
    message: message || 'لا توجد ملاحظات',
    propertyId: propertyId || null,
    createdAt: new Date().toISOString()
  };

  store.contacts.unshift(contact);
  addActivity(store, `استفسار جديد من ${name} بشأن عقار ${propertyId || 'عام'}`);
  saveStore(store);

  res.status(201).json({ success: true, data: contact, message: 'تم إرسال طلبك بنجاح، وسيتواصل معك أحد خبراء العقارات.' });
});

app.get('/api/activities', (req, res) => {
  const store = readStore();
  res.json({ success: true, data: store.activities });
});

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`✅ موقع العقارات يعمل على http://localhost:${PORT}`);
});
