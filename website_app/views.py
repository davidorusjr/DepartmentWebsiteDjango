from django.shortcuts import render
from django.core.mail import send_mail

# HOME PAGE
def index(request):
    return render(request, 'index.html', {})

# ABOUT US - OVERVIEW PAGE
def overview(request):
    return render(request, 'abt_us_overview.html', {})

# ABOUT US - PHILOSOPHY AND HISTORY PAGE
def philosophy(request):
    return render(request, 'abt_us_philosophy.html', {})

# ABOUT US - ADMISSION PAGE
def admission(request):
    return render(request, 'abt_us_admission.html', {})

def contact(request):
    if request.method == "POST":
        author = request.POST.get('author', '').strip()
        email = request.POST.get('email', '').strip()
        subject = request.POST.get('subject', '').strip() or 'Department Website Inquiry'
        comment = request.POST.get('comment', '').strip()

        if not author or not email or not comment:
            return render(request, 'contact.html', {
                'error': 'Please fill in your name, email address, and message.',
                'form_data': {
                    'author': author,
                    'email': email,
                    'subject': subject if subject != 'Department Website Inquiry' else '',
                    'comment': comment,
                },
            })

        send_mail(
            f"[CEN Website] {subject}",
            f"From: {author} <{email}>\n\n{comment}",
            email,
            ['weirdolado@gmail.com'],
            fail_silently=True,
        )

        return render(request, 'contact.html', {
            'author': author,
            'email': email,
            'subject': subject,
            'comment': comment,
        })

    return render(request, 'contact.html', {})