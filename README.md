<div align="center">

# 🌍 Global Smart Tourism

### A Full-Stack Travel Management System

Browse tour packages, select hotels, book transport and confirm your entire trip in one seamless flow.

![Python](https://img.shields.io/badge/Python-3.x-3776AB?style=for-the-badge&logo=python&logoColor=white)
![Django](https://img.shields.io/badge/Django-Backend-092E20?style=for-the-badge&logo=django&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-Frontend-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![SQLite](https://img.shields.io/badge/SQLite-Database-003B57?style=for-the-badge&logo=sqlite&logoColor=white)

</div>

---

## 📑 Table of Contents

- [About the Project](#-about-the-project)
- [Key Features](#-key-features)
- [Screenshots](#-screenshots)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
- [Pricing Logic](#-pricing-logic)
- [Booking Flow](#-booking-flow)
- [Roadmap](#-roadmap)
- [Contributing](#-contributing)
- [Author](#-author)

---

## 📖 About the Project

**Global Smart Tourism** is a web-based travel management platform built with **Django** and **JavaScript**. It lets travellers explore curated tour packages, choose hotel rooms, arrange cabs or buses, and confirm bookings with a live price summary that includes taxes and service fees.

---

## ✨ Key Features

| Feature | Description |
|---|---|
| 🧳 **Tour Packages** | Curated packages with duration, rating, traveller count and per-person pricing |
| 🏨 **Hotel Booking** | Choose room tiers, guests, number of rooms and length of stay |
| 💰 **Live Pricing** | Totals update instantly with 12% GST and service fees |
| 🚖 **Transport Booking** | Cabs and buses matched to your package through a 3-step flow |
| ✅ **Booking Confirmation** | Quick form for personal and travel details with a live price summary |
| 🌗 **Theme Toggle** | Dark and light mode support |
| 🧭 **Easy Navigation** | Dashboard, Packages, Gallery and Hotels pages |

---

## 📸 Screenshots

<table>
  <tr>
    <td align="center" width="50%">
      <b>🏨 Hotels & Reservation Control</b><br><br>
      <img src="screenshots/hotels.png" alt="Hotels page" width="100%">
    </td>
    <td align="center" width="50%">
      <b>🧳 Package Details</b><br><br>
      <img src="screenshots/package-details.png" alt="Package details page" width="100%">
    </td>
  </tr>
  <tr>
    <td align="center" width="50%">
      <b>🚖 Transport Booking</b><br><br>
      <img src="screenshots/transport-booking.png" alt="Transport booking page" width="100%">
    </td>
    <td align="center" width="50%">
      <b>✅ Booking Confirmation</b><br><br>
      <img src="screenshots/booking-confirmation.png" alt="Booking confirmation page" width="100%">
    </td>
  </tr>
</table>

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| **Backend** | Python, Django |
| **Frontend** | HTML5, CSS3, JavaScript |
| **Database** | SQLite3 |
| **Templating** | Django Templates |
| **Version Control** | Git & GitHub |

---

## 📁 Project Structure

```text
SmartTourism-Project/
│
├── frontend/            # Frontend source files
├── static/              # Static assets (CSS, JS, images)
├── templates/           # Django HTML templates
├── tourism/             # Django app: packages, hotels, bookings
├── travel/              # Django project config and transport
├── screenshots/         # README preview images
│
├── db.sqlite3           # SQLite database
├── manage.py            # Django management script
├── requirements.txt     # Python dependencies
└── README.md            # Project documentation
```

---

## 🚀 Getting Started

### Prerequisites

- Python 3.8 or higher
- pip
- Git

### Installation

**1. Clone the repository**

```bash
git clone https://github.com/VivinKrishnanS/SmartTourism-Project.git
cd SmartTourism-Project
```

**2. Create and activate a virtual environment**

```bash
python -m venv venv

# Windows
venv\Scripts\activate

# macOS / Linux
source venv/bin/activate
```

**3. Install dependencies**

```bash
pip install -r requirements.txt
```

**4. Apply database migrations**

```bash
python manage.py migrate
```

**5. (Optional) Create an admin user**

```bash
python manage.py createsuperuser
```

**6. Start the development server**

```bash
python manage.py runserver
```

Open **http://127.0.0.1:8000/** in your browser.

---

## 🧮 Pricing Logic

```text
Base Total   = Room price × Nights × Rooms
GST + Fees   = 12% of Base Total
Grand Total  = Base Total + GST + Fees
```

**Example:** ₹24,150 × 6 nights × 1 room = ₹1,44,900
Add 12% (₹17,388) for a grand total of **₹1,62,288**.

---

## 🔄 Booking Flow

```text
Browse Packages  →  Select Hotel  →  Book Transport  →  Confirm Details  →  Payment
```

1. **Browse** tour packages from the dashboard
2. **Select** a hotel, room type, guests and nights
3. **Book transport** by choosing destination, trip details, then a cab or bus
4. **Confirm** with name, email, phone, city, country, check-in date and travellers
5. **Pay** after reviewing the total price

---

## 🗺️ Roadmap

- [ ] User authentication and booking history
- [ ] Online payment gateway integration
- [ ] Email and SMS booking confirmations
- [ ] REST API with Django REST Framework
- [ ] Reviews and ratings for packages and hotels

---

## 🤝 Contributing

Contributions are welcome.

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature`
3. Commit your changes: `git commit -m "Add your feature"`
4. Push to the branch: `git push origin feature/your-feature`
5. Open a Pull Request

---

## 👤 Author

**Vivin Krishnan S**

[![GitHub](https://img.shields.io/badge/GitHub-VivinKrishnanS-181717?style=flat&logo=github)](https://github.com/VivinKrishnanS)

---

<div align="center">

⭐ If you like this project, give it a star!

<sub>Hotel and package data shown in the app is for demonstration purposes only.</sub>

</div>
