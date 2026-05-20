# Laporan Hasil Praktikum: Final Project Aplikasi Berbasis Container

## Identitas Mahasiswa

* **Nama:** I Komang Wahyu Kurniawan
* **NIM:** 2415354044
* **Kelas/Rombel:** 4D-TRPL
* **Tanggal Praktikum:** 20 Mei 2026

---

## Teknologi & Tools yang Digunakan

* **Sistem Operasi:** Windows 11
* **Containerization:** Docker & Docker Compose
* **Bahasa Pemrograman / Framework:** Node.js + Express.js
* **Database:** MySQL
* **Tools Lain:** VS Code, GitHub, Postman

---

# Langkah-Langkah Praktikum & Dokumentasi

## Langkah 1: Membuat Struktur Project

Pada tahap ini dilakukan pembuatan struktur project aplikasi backend Node.js yang terdiri dari Dockerfile, docker-compose.yml, environment variable, dan source code aplikasi.

Struktur project:

```bash
project-app/
│
├── app/
│   ├── Dockerfile
│   ├── .dockerignore
│   ├── .env
│   ├── package.json
│   └── app.js
│
├── img/
├── docker-compose.yml
└── README.md
```

**Dokumentasi/Screenshot:**

![Struktur Project](img/struktur-project.png)

---

## Langkah 2: Membuat Dockerfile dan Docker Compose

Pada tahap ini dilakukan konfigurasi Dockerfile untuk backend Node.js dan docker-compose.yml untuk menjalankan multi-container application antara backend dan database MySQL.

Perintah menjalankan Docker Compose:

```bash
docker compose up --build
```

Hasil pengujian menunjukkan bahwa container backend dan database berhasil dijalankan menggunakan Docker Compose.

**Dokumentasi/Screenshot:**

![Docker Compose](img/docker-compose.png)

---

## Langkah 3: Pengujian Docker Compose, Volume, Network, dan Container

Pengujian dilakukan untuk memastikan container backend dan MySQL berjalan dengan baik serta terhubung melalui Docker Network dan Docker Volume.

Perintah pengujian:

```bash
docker ps
```

```bash
docker volume ls
```

```bash
docker network ls
```

Hasil pengujian menunjukkan:

* Container backend_app berjalan
* Container mysql_db berjalan
* Docker volume berhasil dibuat
* Docker network berhasil dibuat

Docker Volume digunakan untuk menyimpan data database MySQL secara persisten sehingga data tidak hilang meskipun container dihapus atau dijalankan ulang.

Docker Network memungkinkan container backend dan MySQL saling berkomunikasi menggunakan nama service/container tanpa perlu menggunakan IP Address manual.

**Dokumentasi/Screenshot:**

![Docker PS](img/docker-ps.png)

![Docker Volume](img/docker-volume.png)

![Docker Network](img/docker-network.png)

---

## Langkah 4: Pengujian Endpoint API Menggunakan Browser dan Postman

Pengujian endpoint dilakukan menggunakan Browser dan Postman untuk memastikan fitur CRUD User berjalan dengan baik.

### Endpoint GET /users

Request:

```bash
http://localhost:3000/users
```

Response awal:

```json
[]
```

### Endpoint POST /users

Request:

```json
{
  "name": "I Komang Wahyu Kurniawan",
  "email": "komang@gmail.com"
}
```

Response:

```json
{
  "message": "User added",
  "id": 1
}
```

### Endpoint GET /users Setelah Input Data

Response:

```json
[
  {
    "id": 1,
    "name": "I Komang Wahyu Kurniawan",
    "email": "komang@gmail.com"
  }
]
```

Hasil pengujian menunjukkan bahwa endpoint CRUD berhasil berjalan dengan baik dan data berhasil tersimpan pada database MySQL.

**Dokumentasi/Screenshot:**

![GET Users](img/get-users.png)

![POST Users](img/post-users.png)

---

## Langkah 5: Pengujian Upload ke Docker Hub

Pada tahap ini image backend diunggah ke Docker Hub agar dapat digunakan kembali pada environment lain.

Login Docker Hub:

```bash
docker login
```

Tag image:

```bash
docker tag project-app-backend wahyu1122/project-app-backend:v1
```

Push image:

```bash
docker push wahyu1122/project-app-backend:v1
```

Hasil pengujian:

* Image berhasil di-push ke Docker Hub
* Repository image berhasil dibuat
* Image dapat diakses kembali melalui Docker Hub

**Dokumentasi/Screenshot:**

![Docker Hub Push](img/dockerhub-push.png)

---

## Langkah 6: Pengujian Pull dan Run Image Docker Hub

Pengujian dilakukan dengan melakukan pull image dari Docker Hub dan menjalankannya kembali menggunakan Docker.

Perintah:

```bash
docker pull wahyu1122/project-app-backend:v1
```

```bash
docker run -d -p 3000:3000 wahyu1122/project-app-backend:v1
```

Hasil pengujian menunjukkan bahwa image berhasil dijalankan kembali dari Docker Hub tanpa perlu melakukan build ulang.

**Dokumentasi/Screenshot:**

![Docker Pull](img/docker-pull.png)

---

## Kendala dan Solusi

### Kendala:

* Container MySQL dan backend mengalami conflict name karena container lama masih berjalan.
* Backend gagal terkoneksi ke MySQL saat startup pertama.
* Docker push mengalami error authorization failed saat upload image ke Docker Hub.

### Solusi:

* Menghapus container lama menggunakan:

```bash
docker rm -f mysql_db
docker rm -f backend_app
```

* Menambahkan retry connection pada aplikasi Node.js agar menunggu MySQL siap digunakan.
* Login ulang Docker Hub dan memperbaiki username repository sebelum melakukan push image.

---

# Hasil Akhir Praktikum

Hasil akhir praktikum menunjukkan bahwa aplikasi backend berhasil dijalankan menggunakan Docker Compose dengan container:

* backend_app
* mysql_db

Aplikasi dapat diakses melalui:

```bash
http://localhost:3000/users
```

Seluruh layanan berjalan dengan baik dan saling terhubung melalui Docker Network.

---

# Kesimpulan

Praktikum berhasil dilakukan dengan membangun aplikasi backend berbasis Node.js dan MySQL menggunakan arsitektur multi-container Docker Compose.

Dockerfile berhasil digunakan untuk membangun image aplikasi backend, sedangkan Docker Compose berhasil mengelola container backend dan database secara otomatis.

Penggunaan Docker Volume memungkinkan data database tetap tersimpan secara persisten, sedangkan Docker Network memungkinkan komunikasi antar-container berjalan dengan baik.

Seluruh endpoint CRUD User berhasil diuji menggunakan Browser dan Postman. Selain itu image aplikasi juga berhasil diunggah ke Docker Hub sehingga aplikasi dapat dijalankan kembali pada environment lain dengan lebih mudah dan konsisten.
