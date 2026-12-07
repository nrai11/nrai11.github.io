import { useEffect, useRef, useState } from 'react';
import Layout from '../Layout.jsx';

// Photo info and marker coordinates projected onto world.svg's Mercator canvas
const photos = [
  {
    id: "romania",
    caption: "Fagaras, Romania · Summer",
    location: "A view along the Transfagarasan Highway",
    image: "images/romania.jpeg",
    alt: "Forested mountains surrounding a deep valley.",
    mapLabel: "Romania",
    mapX: 544.9, mapY: 318, labelX: 561, labelY: 309, labelAnchor: "start"
  },
  {
    id: "new-york",
    caption: "New York City, USA · Autumn",
    location: "In New York City for my cousin’s wedding",
    image: "images/nyc.jpeg",
    alt: "New York City’s skyline, with the Empire State Building rising above nearby buildings.",
    mapLabel: "New York",
    mapX: 267, mapY: 337.8, labelX: 250, labelY: 327, labelAnchor: "end"
  },
  {
    id: "tokyo",
    caption: "Tokyo, Japan · Spring",
    location: "Visiting Japan with my parents",
    image: "images/japan.jpeg",
    alt: "Tokyo Skytree beside an elevated train and canal.",
    mapLabel: "Tokyo",
    mapX: 866.9, mapY: 355.7, labelX: 883, labelY: 346, labelAnchor: "start"
  },
  {
    id: "dunedin",
    caption: "Dunedin, New Zealand · Summer",
    location: "Spending Thanksgiving in New Zealand",
    image: "images/nz.jpeg",
    alt: "Coastal cliffs and blue water seen from a grassy overlook.",
    mapLabel: "Dunedin",
    mapX: 953.6, mapY: 607.7, labelX: 936, labelY: 628, labelAnchor: "end"
  },
  {
    id: "banff",
    caption: "Banff, Canada · Summer",
    location: "Hiking in the Rockies",
    image: "images/banff.jpeg",
    alt: "A person standing at a railing overlooking a mountain valley in Banff.",
    mapLabel: "Banff",
    mapX: 150.3, mapY: 295.4, labelX: 164, labelY: 284, labelAnchor: "start"
  },
  {
    id: "lisbon",
    caption: "Lisbon, Portugal · Spring",
    location: "Climbing Lisbon’s hills",
    image: "images/portugal.jpeg",
    alt: "Lisbon’s buildings seen from a tree-lined hillside.",
    mapLabel: "Lisbon",
    mapX: 449.2, mapY: 345, labelX: 432, labelY: 365, labelAnchor: "end"
  },
  {
    id: "athens",
    caption: "Athens, Greece · Spring",
    location: "Exploring the Acropolis",
    image: "images/greece.jpeg",
    alt: "Athens below the hilltop of the Acropolis.",
    mapLabel: "Athens",
    mapX: 541.4, mapY: 347.7, labelX: 557, labelY: 366, labelAnchor: "start"
  },
  {
    id: "bavaria",
    caption: "Bavaria, Germany · Summer",
    location: "Visiting Neuschwanstein Castle",
    image: "images/germany.jpeg",
    alt: "Neuschwanstein Castle on a hill above a green valley.",
    mapLabel: "Bavaria",
    mapX: 505, mapY: 311, labelX: 505, labelY: 292, labelAnchor: "middle"
  }
].map((photo) => ({
  ...photo,
  className: "photo-card",
  src: `${import.meta.env.BASE_URL}${photo.image}`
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
      <section className="travel-map-section wrap" aria-labelledby="travel-map-heading">
        <h2 id="travel-map-heading">Explore the map</h2>
        <p>Select a marker to view a photo.</p>
        <svg className="travel-map" viewBox="0 0 1010 665" role="group" aria-labelledby="travel-map-title travel-map-description">
          <title id="travel-map-title">Travel photo locations</title>
          <desc id="travel-map-description">A world map with selectable markers for eight travel destinations.</desc>
          <rect className="travel-map-ocean" width="1010" height="665" rx="14" />
          <image
            className="travel-map-world"
            href={`${import.meta.env.BASE_URL}images/world.svg`}
            width="1010"
            height="665"
          />
          {photos.map((photo) => (
            <g
              className={`travel-map-marker${selectedPhoto?.id === photo.id ? " is-selected" : ""}`}
              key={photo.id}
              transform={`translate(${photo.mapX} ${photo.mapY})`}
              role="button"
              tabIndex="0"
              aria-label={`Open photo: ${photo.caption}`}
              aria-pressed={selectedPhoto?.id === photo.id}
              onClick={() => setSelectedPhoto(photo)}
            >
              <circle className="travel-map-marker-ring" r="12" />
              <text className="travel-map-marker-label" x={photo.labelX - photo.mapX} y={photo.labelY - photo.mapY} textAnchor={photo.labelAnchor}>{photo.mapLabel}</text>
            </g>
          ))}
        </svg>
      </section>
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
