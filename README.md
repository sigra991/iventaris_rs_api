# 📦 API ROUTES INVENTARIS

Dokumentasi sederhana untuk endpoint API RS.

---

# 🔐 AUTH

```
POST   /api/auth/register
POST   /api/auth/login
GET    /api/auth/me
```

---

# 📦 BARANG

```
GET    /api/barang
GET    /api/barang/:id
POST   /api/barang
PUT    /api/barang/:id
DELETE /api/barang/:id
```

Query:

```
/api/barang?kategori=1
/api/barang?supplier=2
/api/barang?search=nama
```

---

# 🏷️ KATEGORI

```
GET    /api/kategori
POST   /api/kategori
PUT    /api/kategori/:id
DELETE /api/kategori/:id
```

---

# 🚚 SUPPLIER

```
GET    /api/supplier
POST   /api/supplier
PUT    /api/supplier/:id
DELETE /api/supplier/:id
```

---

# 📥 STOK MASUK

```
GET    /api/stok-masuk
POST   /api/stok-masuk
```

---

# 📤 STOK KELUAR

```
GET    /api/stok-keluar
POST   /api/stok-keluar
```
