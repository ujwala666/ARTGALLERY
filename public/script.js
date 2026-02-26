async function login() {
  const res = await fetch("/login", {
    method: "POST",
    headers: {"Content-Type":"application/json"},
    body: JSON.stringify({
      username: username.value,
      password: password.value
    })
  });

  if(res.ok) window.location = "dashboard.html";
  else alert("Login failed");
}

// Upload Artwork
if(document.getElementById("uploadForm")){
  uploadForm.onsubmit = async e => {
    e.preventDefault();
    const formData = new FormData(uploadForm);

    await fetch("/upload", {method:"POST", body:formData});
    alert("Uploaded!");
  };
}

// Load Gallery
async function loadGallery(){
  const res = await fetch("/artworks");
  const artworks = await res.json();

  gallery.innerHTML = artworks.map(a => `
    <div class="card">
      <img src="/uploads/${a.filename}" width="200">
      <h3>${a.title}</h3>
      <p>${a.artist}</p>
    </div>
  `).join("");
}

if(document.getElementById("gallery")) loadGallery();