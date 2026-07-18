import { initializeApp } from "firebase/app";
import { 
  getFirestore, 
  collection, 
  addDoc, 
  doc, 
  setDoc, 
  deleteDoc,
  query, 
  orderBy, 
  onSnapshot,
  serverTimestamp 
} from "firebase/firestore";

import { 
  INITIAL_SERVICES, 
  INITIAL_PROJECTS, 
  INITIAL_TESTIMONIALS, 
  INITIAL_BLOG_POSTS 
} from "./data";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyA0VtloFLnwQcwtZnAJJa7qperTTtkwj-c",
  authDomain: "my-website-83cf8.firebaseapp.com",
  projectId: "my-website-83cf8",
  storageBucket: "my-website-83cf8.firebasestorage.app",
  messagingSenderId: "30790061091",
  appId: "1:30790061091:web:5a614955b1987c975c7596",
  measurementId: "G-G31421BZ6Y"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);

// --- Local Storage Fallback Helpers ---
const saveToLocalList = (key: string, item: any) => {
  try {
    const localData = localStorage.getItem(key);
    let items = localData ? JSON.parse(localData) : [];
    if (!Array.isArray(items)) items = [];
    
    const existingIndex = items.findIndex((i: any) => i.id === item.id);
    if (existingIndex > -1) {
      items[existingIndex] = { ...items[existingIndex], ...item };
    } else {
      items.push(item);
    }
    localStorage.setItem(key, JSON.stringify(items));
  } catch (err) {
    console.error(`Failed to save to local storage for key ${key}:`, err);
  }
};

// --- Firestore Helpers ---

// 1. Chat Messages
export interface ChatMessage {
  id?: string;
  sender: "user" | "bot" | "admin";
  text: string;
  timestamp: any;
  userEmail?: string;
}

export const saveChatMessage = async (msg: Omit<ChatMessage, "timestamp">) => {
  const tempId = "chat-" + Date.now();
  const localMsg: ChatMessage = {
    ...msg,
    id: tempId,
    timestamp: new Date()
  };
  saveToLocalList("tds_chats", localMsg);

  try {
    const colRef = collection(db, "chats");
    await addDoc(colRef, {
      ...msg,
      timestamp: serverTimestamp()
    });
  } catch (error) {
    console.warn("Firestore saveChatMessage error (using local storage fallback):", error);
  }
};

export const subscribeToChatMessages = (onUpdate: (messages: ChatMessage[]) => void) => {
  const colRef = collection(db, "chats");
  const q = query(colRef, orderBy("timestamp", "asc"));
  let hasReceivedData = false;

  const loadLocalFallback = () => {
    try {
      const localData = localStorage.getItem("tds_chats");
      let messages = localData ? JSON.parse(localData) : [];
      if (!Array.isArray(messages)) messages = [];
      
      const parsedMessages = messages.map((m: any) => ({
        ...m,
        timestamp: typeof m.timestamp === "string" ? new Date(m.timestamp) : m.timestamp
      }));
      onUpdate(parsedMessages);
    } catch (err) {
      console.error("Failed to load local chat messages fallback:", err);
      onUpdate([]);
    }
  };

  return onSnapshot(q, (snapshot) => {
    if (snapshot.empty) {
      if (!hasReceivedData) {
        hasReceivedData = true;
        onUpdate([]);
      }
      return;
    }
    const messages: ChatMessage[] = [];
    snapshot.forEach((doc) => {
      const data = doc.data();
      messages.push({
        id: doc.id,
        sender: data.sender,
        text: data.text,
        timestamp: data.timestamp ? data.timestamp.toDate() : new Date(),
        userEmail: data.userEmail || ""
      });
    });
    hasReceivedData = true;
    localStorage.setItem("tds_chats", JSON.stringify(messages));
    onUpdate(messages);
  }, (error) => {
    console.warn("Firestore subscribeToChatMessages error (falling back to local storage):", error);
    loadLocalFallback();
  });
};

// 2. Contact Messages & Consultations
export const saveContactMessage = async (message: any) => {
  const docId = message.id || "msg-" + Date.now();
  const updatedMsg = {
    ...message,
    id: docId,
    createdAt: message.createdAt || new Date().toISOString()
  };
  saveToLocalList("tds_messages", updatedMsg);

  try {
    await setDoc(doc(db, "messages", docId), {
      ...updatedMsg,
      timestamp: serverTimestamp()
    });
  } catch (error) {
    console.warn("Firestore saveContactMessage error (using local storage fallback):", error);
  }
};

export const subscribeToContactMessages = (onUpdate: (messages: any[]) => void) => {
  const colRef = collection(db, "messages");
  const q = query(colRef, orderBy("createdAt", "desc"));
  let hasReceivedData = false;

  const loadLocalFallback = () => {
    try {
      const localData = localStorage.getItem("tds_messages");
      let messages = localData ? JSON.parse(localData) : [];
      if (!Array.isArray(messages)) messages = [];
      onUpdate(messages);
    } catch (err) {
      console.error("Failed to load local contact messages fallback:", err);
      onUpdate([]);
    }
  };

  return onSnapshot(q, (snapshot) => {
    if (snapshot.empty) {
      if (!hasReceivedData) {
        hasReceivedData = true;
        onUpdate([]);
      }
      return;
    }
    const messages: any[] = [];
    snapshot.forEach((doc) => {
      messages.push({ id: doc.id, ...doc.data() });
    });
    hasReceivedData = true;
    localStorage.setItem("tds_messages", JSON.stringify(messages));
    onUpdate(messages);
  }, (error) => {
    console.warn("Firestore subscribeToContactMessages error (falling back to local storage):", error);
    loadLocalFallback();
  });
};

// 3. Subscribers
export const saveSubscriber = async (subscriber: any) => {
  const docId = subscriber.id || "sub-" + Date.now();
  const updatedSub = {
    ...subscriber,
    id: docId,
    createdAt: subscriber.createdAt || new Date().toISOString()
  };
  saveToLocalList("tds_subscribers", updatedSub);

  try {
    await setDoc(doc(db, "subscribers", docId), {
      ...updatedSub,
      timestamp: serverTimestamp()
    });
  } catch (error) {
    console.warn("Firestore saveSubscriber error (using local storage fallback):", error);
  }
};

export const subscribeToSubscribers = (onUpdate: (subscribers: any[]) => void) => {
  const colRef = collection(db, "subscribers");
  const q = query(colRef, orderBy("createdAt", "desc"));
  let hasReceivedData = false;

  const loadLocalFallback = () => {
    try {
      const localData = localStorage.getItem("tds_subscribers");
      let subscribers = localData ? JSON.parse(localData) : [];
      if (!Array.isArray(subscribers)) subscribers = [];
      onUpdate(subscribers);
    } catch (err) {
      console.error("Failed to load local subscribers fallback:", err);
      onUpdate([]);
    }
  };

  return onSnapshot(q, (snapshot) => {
    if (snapshot.empty) {
      if (!hasReceivedData) {
        hasReceivedData = true;
        onUpdate([]);
      }
      return;
    }
    const subscribers: any[] = [];
    snapshot.forEach((doc) => {
      subscribers.push({ id: doc.id, ...doc.data() });
    });
    hasReceivedData = true;
    localStorage.setItem("tds_subscribers", JSON.stringify(subscribers));
    onUpdate(subscribers);
  }, (error) => {
    console.warn("Firestore subscribeToSubscribers error (falling back to local storage):", error);
    loadLocalFallback();
  });
};

// 4. Blog Posts
export const saveBlogPost = async (post: any) => {
  const docId = post.id || "blog-" + Date.now();
  const updatedPost = {
    ...post,
    id: docId,
    createdAt: post.createdAt || new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  saveToLocalList("tds_blogs", updatedPost);

  try {
    await setDoc(doc(db, "blogs", docId), {
      ...updatedPost,
      timestamp: serverTimestamp()
    });
  } catch (error) {
    console.warn("Firestore saveBlogPost error (using local storage fallback):", error);
  }
};

export const subscribeToBlogPosts = (onUpdate: (posts: any[]) => void) => {
  const colRef = collection(db, "blogs");
  const q = query(colRef, orderBy("createdAt", "desc"));
  let hasReceivedData = false;

  const loadLocalFallback = () => {
    try {
      const localData = localStorage.getItem("tds_blogs");
      let posts = localData ? JSON.parse(localData) : [];
      if (!Array.isArray(posts) || posts.length === 0) {
        posts = INITIAL_BLOG_POSTS;
        localStorage.setItem("tds_blogs", JSON.stringify(posts));
      }
      onUpdate(posts);
    } catch (err) {
      console.error("Failed to load local blogs fallback:", err);
      onUpdate(INITIAL_BLOG_POSTS);
    }
  };

  return onSnapshot(q, (snapshot) => {
    if (snapshot.empty) {
      if (!hasReceivedData) {
        hasReceivedData = true;
        onUpdate([]);
      }
      return;
    }
    const posts: any[] = [];
    snapshot.forEach((doc) => {
      posts.push({ id: doc.id, ...doc.data() });
    });
    hasReceivedData = true;
    localStorage.setItem("tds_blogs", JSON.stringify(posts));
    onUpdate(posts);
  }, (error) => {
    console.warn("Firestore subscribeToBlogPosts error (falling back to local storage):", error);
    loadLocalFallback();
  });
};

// 5. Projects
export const saveProject = async (project: any) => {
  const docId = project.id || "proj-" + Date.now();
  const updatedProj = { ...project, id: docId };
  saveToLocalList("tds_projects", updatedProj);

  try {
    await setDoc(doc(db, "projects", docId), {
      ...updatedProj,
      timestamp: serverTimestamp()
    });
  } catch (error) {
    console.warn("Firestore saveProject error (using local storage fallback):", error);
  }
};

export const subscribeToProjects = (onUpdate: (projects: any[]) => void) => {
  const colRef = collection(db, "projects");
  const q = query(colRef, orderBy("completedAt", "desc"));
  let hasReceivedData = false;

  const loadLocalFallback = () => {
    try {
      const localData = localStorage.getItem("tds_projects");
      let projects = localData ? JSON.parse(localData) : [];
      if (!Array.isArray(projects) || projects.length === 0) {
        projects = INITIAL_PROJECTS;
        localStorage.setItem("tds_projects", JSON.stringify(projects));
      }
      onUpdate(projects);
    } catch (err) {
      console.error("Failed to load local projects fallback:", err);
      onUpdate(INITIAL_PROJECTS);
    }
  };

  return onSnapshot(q, (snapshot) => {
    if (snapshot.empty) {
      if (!hasReceivedData) {
        hasReceivedData = true;
        onUpdate([]);
      }
      return;
    }
    const projects: any[] = [];
    snapshot.forEach((doc) => {
      projects.push({ id: doc.id, ...doc.data() });
    });
    hasReceivedData = true;
    localStorage.setItem("tds_projects", JSON.stringify(projects));
    onUpdate(projects);
  }, (error) => {
    console.warn("Firestore subscribeToProjects error (falling back to local storage):", error);
    loadLocalFallback();
  });
};

// 6. Testimonials
export const saveTestimonial = async (testimonial: any) => {
  const docId = testimonial.id || "test-" + Date.now();
  const updatedTest = { ...testimonial, id: docId };
  saveToLocalList("tds_testimonials", updatedTest);

  try {
    await setDoc(doc(db, "testimonials", docId), updatedTest);
  } catch (error) {
    console.warn("Firestore saveTestimonial error (using local storage fallback):", error);
  }
};

export const subscribeToTestimonials = (onUpdate: (testimonials: any[]) => void) => {
  const colRef = collection(db, "testimonials");
  let hasReceivedData = false;

  const loadLocalFallback = () => {
    try {
      const localData = localStorage.getItem("tds_testimonials");
      let testimonials = localData ? JSON.parse(localData) : [];
      if (!Array.isArray(testimonials) || testimonials.length === 0) {
        testimonials = INITIAL_TESTIMONIALS;
        localStorage.setItem("tds_testimonials", JSON.stringify(testimonials));
      }
      onUpdate(testimonials);
    } catch (err) {
      console.error("Failed to load local testimonials fallback:", err);
      onUpdate(INITIAL_TESTIMONIALS);
    }
  };

  return onSnapshot(colRef, (snapshot) => {
    if (snapshot.empty) {
      if (!hasReceivedData) {
        hasReceivedData = true;
        onUpdate([]);
      }
      return;
    }
    const testimonials: any[] = [];
    snapshot.forEach((doc) => {
      testimonials.push({ id: doc.id, ...doc.data() });
    });
    hasReceivedData = true;
    localStorage.setItem("tds_testimonials", JSON.stringify(testimonials));
    onUpdate(testimonials);
  }, (error) => {
    console.warn("Firestore subscribeToTestimonials error (falling back to local storage):", error);
    loadLocalFallback();
  });
};

// 7. Services
export const saveService = async (service: any) => {
  const docId = service.id || "srv-" + Date.now();
  const updatedService = { ...service, id: docId };
  saveToLocalList("tds_services", updatedService);

  try {
    await setDoc(doc(db, "services", docId), service);
  } catch (error) {
    console.warn("Firestore saveService error (using local storage fallback):", error);
  }
};

export const subscribeToServices = (onUpdate: (services: any[]) => void) => {
  const colRef = collection(db, "services");
  let hasReceivedData = false;

  const loadLocalFallback = () => {
    try {
      const localData = localStorage.getItem("tds_services");
      let services = localData ? JSON.parse(localData) : [];
      if (!Array.isArray(services) || services.length === 0) {
        services = INITIAL_SERVICES;
        localStorage.setItem("tds_services", JSON.stringify(services));
      }
      onUpdate(services);
    } catch (err) {
      console.error("Failed to load local services fallback:", err);
      onUpdate(INITIAL_SERVICES);
    }
  };

  return onSnapshot(colRef, (snapshot) => {
    if (snapshot.empty) {
      if (!hasReceivedData) {
        hasReceivedData = true;
        onUpdate([]);
      }
      return;
    }
    const services: any[] = [];
    snapshot.forEach((doc) => {
      services.push({ id: doc.id, ...doc.data() });
    });
    hasReceivedData = true;
    localStorage.setItem("tds_services", JSON.stringify(services));
    onUpdate(services);
  }, (error) => {
    console.warn("Firestore subscribeToServices error (falling back to local storage):", error);
    loadLocalFallback();
  });
};

// Generic deletions
export const saveRegisteredUser = async (user: any) => {
  const docId = user.email.toLowerCase().replace(/[^a-z0-9]/g, "_"); // safely create valid document ID
  const updatedUser = {
    ...user,
    id: docId,
    createdAt: user.createdAt || new Date().toISOString()
  };
  saveToLocalList("tds_registered_users", updatedUser);

  try {
    await setDoc(doc(db, "users", docId), {
      ...updatedUser,
      timestamp: serverTimestamp()
    });
  } catch (error) {
    console.warn("Firestore saveRegisteredUser error (using local storage fallback):", error);
  }
};

export const subscribeToRegisteredUsers = (onUpdate: (users: any[]) => void) => {
  const colRef = collection(db, "users");
  let hasReceivedData = false;

  const loadLocalFallback = () => {
    try {
      const localData = localStorage.getItem("tds_registered_users");
      let users = localData ? JSON.parse(localData) : [];
      if (!Array.isArray(users)) users = [];
      onUpdate(users);
    } catch (err) {
      console.error("Failed to load local registered users fallback:", err);
      onUpdate([]);
    }
  };

  return onSnapshot(colRef, (snapshot) => {
    if (snapshot.empty) {
      if (!hasReceivedData) {
        hasReceivedData = true;
        onUpdate([]);
      }
      return;
    }
    const users: any[] = [];
    snapshot.forEach((doc) => {
      users.push({ id: doc.id, ...doc.data() });
    });
    hasReceivedData = true;
    localStorage.setItem("tds_registered_users", JSON.stringify(users));
    onUpdate(users);
  }, (error) => {
    console.warn("Firestore subscribeToRegisteredUsers error (falling back to local storage):", error);
    loadLocalFallback();
  });
};

export const deleteFirestoreDoc = async (col: string, id: string) => {
  try {
    await deleteDoc(doc(db, col, id));
  } catch (error) {
    console.warn(`Firestore delete doc error for ${col}:`, error);
  }
  
  // Clean up from local storage fallback too
  try {
    const key = `tds_${col}`;
    const localData = localStorage.getItem(key);
    if (localData) {
      const items = JSON.parse(localData);
      const filtered = items.filter((item: any) => item.id !== id);
      localStorage.setItem(key, JSON.stringify(filtered));
    }
  } catch (err) {
    console.error(`Error deleting from local storage fallback for ${col}:`, err);
  }
};
