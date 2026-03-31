/**
 * firebase-setup.js
 * Firebase Firestore güvenlik kuralları ve başlangıç verilerini kurar.
 * Kullanım: node firebase-setup.js
 *
 * Önce .env dosyasındaki değerleri doldurun.
 */

const { initializeApp } = require('firebase/app');
const { getFirestore, collection, doc, setDoc, writeBatch } = require('firebase/firestore');
const { MERSIN_COURTS } = require('./src/data/mersinCourts.js');

require('dotenv').config();

const firebaseConfig = {
  apiKey:            process.env.EXPO_PUBLIC_FIREBASE_API_KEY,
  authDomain:        process.env.EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId:         process.env.EXPO_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket:     process.env.EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId:             process.env.EXPO_PUBLIC_FIREBASE_APP_ID,
};

async function setup() {
  console.log('🎾 Mersin Tenis — Firebase Kurulumu Başlıyor...\n');

  if (!firebaseConfig.projectId) {
    console.error('❌ Hata: .env dosyası bulunamadı veya EXPO_PUBLIC_FIREBASE_PROJECT_ID boş.');
    console.log('   env.example dosyasını .env olarak kopyalayın ve değerleri doldurun.\n');
    process.exit(1);
  }

  const app = initializeApp(firebaseConfig);
  const db  = getFirestore(app);

  // Mersin kortlarını Firestore'a yükle
  console.log('📍 Mersin kortları yükleniyor...');
  const batch = writeBatch(db);
  MERSIN_COURTS.forEach(court => {
    const ref = doc(db, 'courts', court.id);
    batch.set(ref, {
      name:         court.name,
      address:      court.address,
      lat:          court.lat,
      lng:          court.lng,
      type:         court.type,
      totalCourts:  court.totalCourts,
      phone:        court.phone,
      createdAt:    new Date().toISOString(),
    });
  });
  await batch.commit();
  console.log(`   ✅ ${MERSIN_COURTS.length} kort yüklendi.\n`);

  // Uygulama meta verisi
  await setDoc(doc(db, 'app', 'config'), {
    city:      'Mersin',
    version:   '1.0.0',
    updatedAt: new Date().toISOString(),
  });
  console.log('   ✅ Uygulama yapılandırması kaydedildi.\n');

  console.log('🎉 Kurulum tamamlandı!\n');
  console.log('Sonraki adımlar:');
  console.log('  1. Firebase Console → Authentication → Phone numarası aktif et');
  console.log('  2. Firebase Console → Firestore → Rules sekmesine git');
  console.log('     README.md içindeki güvenlik kurallarını yapıştır ve yayınla');
  console.log('  3. npm install && npx expo start\n');
  process.exit(0);
}

setup().catch(err => {
  console.error('❌ Kurulum hatası:', err.message);
  process.exit(1);
});
