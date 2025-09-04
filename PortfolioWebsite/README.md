## Odrick Smith — Portfolio

Run locally with Python (Flask) to enable the contact form backend.

### Prerequisites
- Python 3.9+

### Setup
```bash
python -m venv .venv
. .venv/Scripts/activate
pip install -r requirements.txt
python server/app.py
```
Then open `http://127.0.0.1:5000` in your browser.

### Project Structure
- `index.html`: Main site
- `assets/css/style.css`: Styles
- `assets/js/main.js`: Interactivity and demos
- `server/app.py`: Flask server for the contact endpoint

### Replace Profile Photo
Add your photo at `assets/images/profile.jpg` (recommended 600–1000px wide, JPEG/PNG). A `favicon.png` can also be placed in `assets/images/`.

### Notes
- The AI demos are mock interactions for showcase purposes only.
- Contact messages are appended to `server/messages.csv`.


