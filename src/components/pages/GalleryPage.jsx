import { useEffect, useRef, useState } from 'react';
import Layout from '../Layout.jsx';

// Photo info with title, caption, and image source
const photos = [
  ["Fagaras, Romania · Summer", "A view along the Transfagarasan Highway", "images/romania.jpeg", "Forested mountains surrounding a deep valley."],
  ["New York City, USA · Autumn", "In New York City for my cousin’s wedding", "images/nyc.jpeg", "New York City’s skyline, with the Empire State Building rising above nearby buildings."],
  ["Tokyo, Japan · Spring", "Visiting Japan with my parents", "images/japan.jpeg", "Tokyo Skytree beside an elevated train and canal."],
  ["Dunedin, New Zealand · Summer", "Spending Thanksgiving in New Zealand", "images/nz.jpeg", "Coastal cliffs and blue water seen from a grassy overlook."],
  ["Banff, Canada · Summer", "Hiking in the Rockies", "images/banff.jpeg", "A person standing at a railing overlooking a mountain valley in Banff."],
  ["Lisbon, Portugal · Spring", "Climbing Lisbon’s hills", "images/portugal.jpeg", "Lisbon’s buildings seen from a tree-lined hillside."],
  ["Athens, Greece · Spring", "Exploring the Acropolis", "images/greece.jpeg", "Athens below the hilltop of the Acropolis."],
  ["Bavaria, Germany · Summer", "Visiting Neuschwanstein Castle", "images/germany.jpeg", "Neuschwanstein Castle on a hill above a green valley."],
].map(([caption, location, image, alt]) => ({
  caption,
  location,
  alt,
  className: "photo-card",
  src: `${import.meta.env.BASE_URL}${image}`
}));

// Component for gallery page with grid of photos which can be viewed in a dialog
function GalleryPage() {
  // State to hold the currently selected photo for viewing in a dialog
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const dialogRef = useRef(null);

  // Effect to open or close the dialog based on the selected photo
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (selectedPhoto && !dialog.open) dialog.showModal();
    if (!selectedPhoto && dialog.open) dialog.close();
  }, [selectedPhoto]);

  // Render the gallery page with a grid of photos and a dialog for viewing selected photos
  return (
    <Layout>
      <section className="page-desc-section gallery-intro wrap"><h1>Photos from my travels.</h1><p className="page-desc-text">Some places I've been to recently.</p></section>
      <section className="gallery-section section-pad"><div className="wrap photo-grid">
        {photos.map((photo, index) => (
          <figure className={photo.className} key={photo.caption}>
            <a className="photo-button" href={photo.src} aria-label={`View photo: ${photo.caption}`} onClick={(event) => {
              event.preventDefault();
              setSelectedPhoto(photo);
            }}>
              <img src={photo.src} alt={photo.alt} loading={index === 0 ? "eager" : "lazy"} decoding="async" />
            </a>
            <figcaption><strong>{photo.caption}</strong><small>{photo.location}</small></figcaption>
          </figure>
        ))}
      </div></section>
      <dialog
        className="photo-viewer"
        aria-label="Photo viewer"
        ref={dialogRef}
        onCancel={() => setSelectedPhoto(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) setSelectedPhoto(null);
        }}
      >
        <button className="photo-viewer-close" type="button" aria-label="Close photo" onClick={() => setSelectedPhoto(null)}>×</button>
        <img src={selectedPhoto ? selectedPhoto.src : undefined} alt={selectedPhoto ? selectedPhoto.alt : ""} />
        <p>{selectedPhoto ? selectedPhoto.caption : ""}</p>
      </dialog>
    </Layout>
  );
}

export default GalleryPage;
