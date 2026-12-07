🌍 Global Smart Tourism – Travel Management System

A full-stack Travel Management Platform built with Django (Python) on the backend and HTML, CSS & JavaScript on the frontend. Users can browse tour packages, pick hotels, book cabs/buses, and confirm their entire trip in one flow, with live price calculation including GST and service fees.

Repository Structure

✨ Features
🧳 Tour Packages – Browse curated packages (e.g. India Heritage Tour, Mauritius Tropical Paradise) with duration, rating, traveller count and per-person pricing.
🏨 Hotel Booking – Choose room tiers (Single, Deluxe Double, Premium Family Suite), guests, number of rooms and nights.
💰 Live Price Calculation – Base total + 12% GST & service fees, with the grand total updated instantly via JavaScript.
🚖 Transport Booking – Cabs and buses matched to your booked packages through a 3-step flow (Destination → Trip details → Choose transport).
✅ Booking Confirmation – Quick booking form with personal and travel details, plus a price summary that updates as travellers change.
🌗 Dark / Light Theme toggle.
🗂️ Dashboard, Packages, Gallery & Hotels navigation.
📸 Screenshots
Hotel Selection & Reservation Control

Hotels

Package Details

Package Details

Transport Booking

Transport Booking

Booking Confirmation

Booking Confirmation

🛠️ Tech Stack
Layer	Technology
Backend	Python, Django
Frontend	HTML5, CSS3, JavaScript
Database	SQLite3 (default Django DB)
Templating	Django Templates
📁 Project Structure

SmartTourism/
├── frontend/        # Frontend source (JS / UI assets)
├── static/          # Static files (CSS, JS, images)
├── templates/       # Django HTML templates
├── tourism/         # Django app – packages, hotels, bookings
├── travel/          # Django project / app – settings, URLs, transport
├── db.sqlite3       # SQLite database
├── manage.py        # Django management script
├── requirements.txt # Python dependencies
└── README.md

🚀 Getting Started
1. Clone the repository
bash
git clone https://github.com/VivinKrishnanS/SmartTourism.git
cd SmartTourism
2. Create and activate a virtual environment
bash
python -m venv venv

# Windows
venv\Scripts\activate

3. Install dependencies
bash
pip install -r requirements.txt
4. Apply migrations
bash
python manage.py makemigrations
python manage.py migrate
5. (Optional) Create an admin user
bash
python manage.py createsuperuser
6. Run the development server
bash
python manage.py runserver

Open http://127.0.0.1:8000/ in your browser.

🧮 Pricing Logic (Hotels)
Base Total  = Room price × Nights × Rooms
GST + Fees  = 12% of Base Total
Grand Total = Base Total + GST + Fees

Example: ₹24,150 × 6 nights × 1 room = ₹1,44,900 → + 12% (₹17,388) = ₹1,62,288

🔄 Booking Flow
Browse packages from the dashboard
Select hotel, room type, guests and nights
Book transport – pick destination, trip details, then cab or bus
Confirm – enter name, email, phone, city, country, check-in date and travellers
Pay – review the total and complete the booking
🗺️ Roadmap
[ ] User authentication & booking history
[ ] Online payment gateway integration
[ ] Email / SMS booking confirmations
[ ] REST API with Django REST Framework
[ ] Reviews & ratings for packages and hotels
🤝 Contributing
Fork the repo
Create a feature branch: git checkout -b feature/your-feature
Commit your changes: git commit -m "Add your feature"
Push and open a Pull Request
👤 Author
<img width="815" height="393" alt="image" src="https://github.com/user-attachments/assets/e8d93688-a8c6-4d01-8185-a94d127bd353" />
<img width="760" height="347" alt="image" src="https://github.com/user-attachments/assets/96c983cc-0b53-4231-8f31-5c654948c572" />
<img width="751" height="355" alt="image" src="https://github.com/user-attachments/assets/baa0ed23-e8a7-414f-bf83-c9ca9589d0b9" />


Vivin Krishnan S GitHub: @VivinKrishnanS

⚠️ Hotel and package data shown in the app is for demonstration purposes only.
