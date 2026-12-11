# Web-Based Platform for the Department of Computer Engineering

A website for the Department of Computer Engineering, Bells University of Technology. It serves as an information centre for prospective and current students and promotes the department's programmes, history, and achievements.

![Home page](https://github.com/user-attachments/assets/21a4dcc8-914e-45b7-b694-600333869557)

## Table of Contents

- [Features](#features)
- [Screenshots](#screenshots)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
- [Contributors](#contributors)

## Features

| Page | Description |
|------|-------------|
| **Home** | A welcoming introduction that highlights the department's goals, philosophy, achievements, and officials. |
| **Overview** | A summary of the department, highlighting its strengths and course features. |
| **Philosophy & History** | The reasoning behind the department's founding and the story of how it came to exist. |
| **Admission & Graduation Requirements** | Information to help prospective students prepare for a successful admission, and what is required to graduate. |
| **Contact** | A contact form that sends messages directly to the department by email, plus an embedded Google Map showing the university's location. |

## Screenshots

| Home | Overview |
|------|----------|
| ![Home page](https://github.com/user-attachments/assets/21a4dcc8-914e-45b7-b694-600333869557) | ![Overview page](https://github.com/user-attachments/assets/efa63d39-4fc4-4799-978f-fdf3185f61ad) |

| Philosophy & History | Admission |
|----------------------|-----------|
| ![Philosophy and history page](https://github.com/user-attachments/assets/40921cd5-1ef1-472c-8af5-48f110221959) | ![Admission page](https://github.com/user-attachments/assets/0adef1da-db65-4850-8a87-8c486f794efa) |

| Contact |
|---------|
| ![Contact page](https://github.com/user-attachments/assets/4e66d99c-7f8a-4717-aa3e-074f10682453) |

## Tech Stack

- **Frontend:** HTML, CSS, JavaScript, Bootstrap 3.3.6
- **Backend:** Django 5.1

## Getting Started

### Prerequisites

- Python 3.10 or higher
- pip

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd <project-folder>

# Create and activate a virtual environment
python -m venv venv
source venv/bin/activate        # Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Apply migrations
python manage.py migrate

# Start the development server
python manage.py runserver
```

Then open http://127.0.0.1:8000/ in your browser.

### Contact Form Configuration

To enable the contact form, set your email settings in `settings.py` (or in environment variables):

```python
EMAIL_HOST = "smtp.example.com"
EMAIL_PORT = 587
EMAIL_USE_TLS = True
EMAIL_HOST_USER = "your-email@example.com"
EMAIL_HOST_PASSWORD = "your-password"
```

> Keep credentials out of version control.

## Contributors

| Name | GitHub |
|------|--------|
| David Orus Jr | [@davidorusjr](https://github.com/davidorusjr) |
| Amah Paul | [@ADE3681](https://github.com/ADE3681) |
| Emmanuel Destiny | [@Destyne321](https://github.com/Destyne321) |
| Okpamen Jeffrey | [@Jeff-0517](https://github.com/Jeff-0517) |
| Adeyemi Samuel | [@Bigsam0100](https://github.com/Bigsam0100) |
