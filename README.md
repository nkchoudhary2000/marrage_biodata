# Premium Marriage Biodata Generator

A high-fidelity, interactive, responsive web service to generate, customize, preview, and download marriage biodata tailored for Indian regional requirements. 

## Features

- **Live Premium Preview**: Interactive A4 sheet preview updates in real-time.
- **5 Built-in Designer Templates**: 
  1. *Royal Marigold* (Traditional Crimson & Gold)
  2. *Sleek Navy Gold* (Elegant Blue & Gold Border)
  3. *Golden Crescent* (Islamic Emerald Green & Gold)
  4. *Floral Watercolor* (Delicate Pinkish Pastels)
  5. *Crimson Mandala* (Classic Indian Mandala Motif)
- **Automatic Empty Field Omission**: Any form field left blank is automatically excluded from the final preview and downloads (no orphan labels or spacing gaps).
- **Candidate Photo Support**: Upload a photo to instantly filter and display photo-compatible templates.
- **Custom Templates Upload**: Users can upload custom background images and tag them as "Photo" or "Text Only" templates. Custom templates are stored client-side in the browser's `LocalStorage`.
- **Custom Fields Manager**: Easily add custom label/value fields (e.g., "Hobbies", "Visa Status") under any section.
- **Dual Export Options**:
  - **Download as PDF**: Uses native browser vector print settings to output a crisp, scalable, text-selectable A4 PDF.
  - **Download as Image (PNG)**: Renders a high-resolution PNG using `html2canvas` for direct and convenient sharing on WhatsApp.
- **Dark Mode / Light Mode**: Sleek, glassmorphic styling options.

---

## Local Development Setup

To run the application locally, you will need **Python 3.8+** installed.

### 1. Install Dependencies
Install the required packages using pip:
```bash
pip install -r requirements.txt
```

### 2. Start the FastAPI Server
Run the FastAPI development server:
```bash
python main.py
```
Or use uvicorn directly:
```bash
uvicorn main:app --reload
```

The application will be available at **`http://localhost:8000`**.

---

## Online Hosting Guide (Free Hosting)

Since this is a Proof of Concept (PoC) project, you can host it online for free using one of the following platforms:

### Option A: Hugging Face Spaces (Recommended)
Hugging Face Spaces is completely free, does not require credit cards, and handles FastAPI apps smoothly.

1. Sign up/log in to [Hugging Face](https://huggingface.co/).
2. Click **New Space** -> Choose a name (e.g., `marriage-biodata-generator`).
3. Select **Docker** as the SDK.
4. Choose **Blank** template (or CPU Basic - Free).
5. In your project, create a `Dockerfile` in the root directory:
   ```dockerfile
   FROM python:3.9
   WORKDIR /code
   COPY ./requirements.txt /code/requirements.txt
   RUN pip install --no-cache-dir --upgrade -r /code/requirements.txt
   COPY . .
   CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "7860"]
   ```
6. Commit and push your files (including `Dockerfile`) to the Hugging Face Git repository.
7. Your app will build and run automatically!

### Option B: Render
Render offers free hosting for Python web services.

1. Push this project to your **GitHub** account.
2. Sign up/log in to [Render](https://render.com/).
3. Click **New** -> **Web Service**.
4. Connect your GitHub repository.
5. Set the following configurations:
   - **Environment**: `Python`
   - **Build Command**: `pip install -r requirements.txt`
   - **Start Command**: `uvicorn main:app --host 0.0.0.0 --port $PORT`
   - **Instance Type**: `Free`
6. Click **Deploy Web Service**. Render will compile and host the app. *(Note: Free services spin down after 15 mins of inactivity and have a brief cold start).*

### Option C: Vercel
Vercel is extremely fast and provides serverless hosting.

1. Install the Vercel CLI: `npm install -g vercel`.
2. Add a `vercel.json` configuration file to the root of your project:
   ```json
   {
     "rewrites": [
       { "source": "/(.*)", "destination": "/api/main" }
     ]
   }
   ```
3. Move `main.py` inside a folder named `api` (`api/main.py`), and update paths to load templates or static files appropriately from the parent directory.
4. Run `vercel` in the root folder to deploy.
