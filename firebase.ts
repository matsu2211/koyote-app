
import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

// 認証機能も使う予定があれば、これもインポートします。
// import { getAuth } from 'firebase/auth'; 

// Google Analyticsを使う場合は、これもインポートします。
// import { getAnalytics } from 'firebase/analytics'; 


// =================================================================================
// 重要: 以下の設定を、あなたの「koyote」プロジェクト（ID: hana-46daf）の情報に書き換えました。
// =================================================================================
const firebaseConfig = {
  // ★重要★: Firebaseコンソール -> プロジェクト設定 -> 「マイアプリ」のWebアプリの設定情報からコピーしてください。
  apiKey: "AIzaSyAB8preL5vilK7iPlv7uzRwCfCtwGkVrjg", 

  // あなたのプロジェクトIDから自動的に生成されます。
  authDomain: "hana-46daf.firebaseapp.com", 
  
  // あなたのプロジェクトIDです。
  projectId: "hana-46daf", 
  
  // あなたのプロジェクトIDから自動的に生成されます。
  storageBucket: "hana-46daf.firebasestorage.app", 
  
  // あなたのプロジェクト番号です。`appId` の中央の数字部分と同じです。
  messagingSenderId: "1055923393995", 
  
  // ★重要★: Firebaseコンソール -> プロジェクト設定 -> 「マイアプリ」のWebアプリの設定情報からコピーしてください。
  appId: "1:1055923393995:web:67e4b410ca475f2467d24e",

  // Google Analytics 4 (GA4) の測定IDです。
  measurementId: "G-1V1D7N6KP1"
};

// Firebaseを初期化
const app = initializeApp(firebaseConfig);

// Cloud Firestoreを初期化し、サービスへの参照を取得
const db = getFirestore(app);

// 必要に応じて、他のFirebaseサービスも初期化してエクスポートします
// 例: 認証サービス
// export const auth = getAuth(app); 
// 例: Analyticsサービス
// export const analytics = getAnalytics(app); 

export { db };
// 他のサービスもエクスポートする場合は、上記のように続けて記述します。
// export { db, auth, analytics };