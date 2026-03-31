# Mersin Tenis Uygulaması

Android Play Store için tenis oyuncu eşleştirme uygulaması.

## Özellikler

- SMS doğrulama ile giriş
- 10 soruluk tenis seviye testi
- Otomatik puan ve seviye hesaplama
- Mersin'deki oyuncularla eşleştirme
- Google Maps üzerinden kort seçimi
- Saatlik müsaitlik takvimi
- Randevu sözleşmesi sistemi (kabul/red/iptal)

## Kurulum

### 1. Gereksinimler

- Node.js 18+
- Expo CLI: `npm install -g expo-cli eas-cli`
- Android Studio (emülatör için) veya fiziksel cihaz

### 2. Bağımlılıkları Yükle

```bash
npm install
```

### 3. Firebase Kurulumu

1. [Firebase Console](https://console.firebase.google.com/) üzerinde yeni proje oluştur
2. Authentication → Sign-in method → Phone aktif et
3. Firestore Database oluştur (test mode ile başla)
4. Project Settings → Web App ekle → config bilgilerini kopyala
5. `firebase.js` dosyasına config bilgilerini gir

### 4. Google Maps API

1. [Google Cloud Console](https://console.cloud.google.com/) → Maps SDK for Android aktif et
2. API Key oluştur
3. `app.json` içindeki `YOUR_GOOGLE_MAPS_API_KEY` kısmını güncelle

### 5. Geliştirme Modunda Çalıştır

```bash
npx expo start
```

### 6. Android Build (Play Store)

```bash
# EAS hesabı oluştur
eas login

# Build al
eas build --platform android --profile production
```

## Proje Yapısı

```
src/
├── navigation/    - Uygulama navigasyonu
├── screens/       - Ekranlar
├── components/    - Yeniden kullanılabilir bileşenler
├── data/          - Mersin kortları listesi
└── utils/         - Puan hesaplama, eşleştirme algoritması
```

## Firestore Güvenlik Kuralları

Firebase Console → Firestore → Rules:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId} {
      allow read: if request.auth != null;
      allow write: if request.auth.uid == userId;
    }
    match /matches/{matchId} {
      allow read, write: if request.auth != null;
    }
    match /appointments/{appointmentId} {
      allow read, write: if request.auth != null &&
        request.auth.uid in resource.data.participants;
      allow create: if request.auth != null;
    }
  }
}
```

## Seviye Sistemi

| Seviye | Puan Aralığı |
|--------|-------------|
| Başlangıç | 0–40 |
| Orta | 41–80 |
| İleri | 81–120 |
| Uzman | 121+ |
