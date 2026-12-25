import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-app.js";
import {
  getAuth, onAuthStateChanged, signInAnonymously, GoogleAuthProvider,
  signInWithPopup, signOut
} from "https://www.gstatic.com/firebasejs/10.12.5/firebase-auth.js";
import {
  getDatabase, ref, onValue, push, set, remove, get
} from "https://www.gstatic.com/firebasejs/10.12.5/firebase-database.js";

export async function connectTree(config, { onItems, onUser, onError }) {
  const app = initializeApp(config);
  const auth = getAuth(app);
  const db = getDatabase(app);
  const ornaments = ref(db, "christmasTree/ornaments");
  let generation = 0;
  onValue(ornaments, snapshot => onItems(snapshot.val()), onError);
  onAuthStateChanged(auth, async user => {
    const current=++generation;
    if (!user) {
      onUser({ isOwner:false, authenticated:false, nonAnonymous:false });
      try { await signInAnonymously(auth); } catch (error) { onError(error); }
      return;
    }
    let isOwner=false;
    if (!user.isAnonymous) {
      try {
        const snapshot=await get(ref(db,"christmasTree/ownerUid"));
        isOwner=snapshot.val()===user.uid;
      } catch { /* A non-owner is not permitted to read the owner UID. */ }
    }
    if(current===generation) onUser({isOwner,authenticated:true,nonAnonymous:!user.isAnonymous});
  });
  return {
    async add(item) {
      if(!auth.currentUser) throw new Error("Authentication is not ready");
      await set(push(ornaments),item);
    },
    async remove(id) { await remove(ref(db,"christmasTree/ornaments/"+id)); },
    async login() { await signInWithPopup(auth,new GoogleAuthProvider()); },
    async logout() { await signOut(auth); }
  };
}