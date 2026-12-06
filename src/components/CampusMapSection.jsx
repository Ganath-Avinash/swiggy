import { useEffect, useMemo, useRef, useState } from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { ArrowRight, ExternalLink, MapPin, ShoppingBasket, Utensils } from 'lucide-react'
import { AMRITA_CAMPUS } from '../data/catalog.js'

export default function CampusMapSection({ stores, onSelectStore, dataSourceLabel }) {
  const mapContainerRef = useRef(null)
  const mapInstanceRef = useRef(null)
  const layerGroupRef = useRef(null)

  const [channelFilter, setChannelFilter] = useState('all')
  const [maxDistanceKm, setMaxDistanceKm] = useState(25)
  const [selectedId, setSelectedId] = useState(stores[0]?.id || null)

  const filteredStores = useMemo(
    () =>
      stores.filter((store) => {
        const matchesChannel = channelFilter === 'all' || store.channel === channelFilter
        const matchesRadius = store.distanceKm <= maxDistanceKm
        return matchesChannel && matchesRadius
      }),
    [stores, channelFilter, maxDistanceKm],
  )

  const activeStore = useMemo(
    () => filteredStores.find((s) => s.id === selectedId) || filteredStores[0] || null,
    [filteredStores, selectedId],
  )

  // Initialize Leaflet map once
  useEffect(() => {
    if (!mapContainerRef.current || mapInstanceRef.current) return undefined

    const map = L.map(mapContainerRef.current, {
      center: [AMRITA_CAMPUS.lat, AMRITA_CAMPUS.lng],
      zoom: 11,
      scrollWheelZoom: false,
    })

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
      maxZoom: 18,
    }).addTo(map)

    layerGroupRef.current = L.layerGroup().addTo(map)
    mapInstanceRef.current = map

    return () => {
      map.remove()
      mapInstanceRef.current = null
      layerGroupRef.current = null
    }
  }, [])

  // Sync markers, 25km radius circle, and bounds when filters/selection change
  useEffect(() => {
    const map = mapInstanceRef.current
    const group = layerGroupRef.current
    if (!map || !group) return

    group.clearLayers()

    // Delivery radius circle (up to 25 km)
    const circle = L.circle([AMRITA_CAMPUS.lat, AMRITA_CAMPUS.lng], {
      radius: maxDistanceKm * 1000,
      color: '#ff5200',
      weight: 2,
      dashArray: '6 6',
      fillColor: '#fc8019',
      fillOpacity: 0.07,
    }).addTo(group)

    // Campus pin
    const campusIcon = L.divIcon({
      className: 'custom-map-pin-wrapper',
      html: `<div class="map-pin map-pin-campus"><span>AVV</span></div>`,
      iconSize: [38, 38],
      iconAnchor: [19, 19],
    })

    L.marker([AMRITA_CAMPUS.lat, AMRITA_CAMPUS.lng], { icon: campusIcon })
      .bindPopup(`<strong>${AMRITA_CAMPUS.shortName}</strong><br/>${AMRITA_CAMPUS.pickupPoint}`)
      .addTo(group)

    // Store markers
    filteredStores.forEach((store) => {
      const isSelected = activeStore?.id === store.id
      const isInstamart = store.channel === 'instamart'
      const markerIcon = L.divIcon({
        className: 'custom-map-pin-wrapper',
        html: `<div class="map-pin ${isInstamart ? 'map-pin-instamart' : 'map-pin-food'} ${isSelected ? 'is-selected' : ''}"><span>${isInstamart ? 'IM' : 'F'}</span></div>`,
        iconSize: [32, 32],
        iconAnchor: [16, 16],
      })

      const marker = L.marker([store.lat, store.lng], { icon: markerIcon })
        .bindPopup(
          `<div class="map-popup">
            <strong>${store.name}</strong><br/>
            <span>${isInstamart ? 'Swiggy Instamart' : 'Swiggy Food'} · ${store.distanceKm} km away</span><br/>
            <small>${store.area} · ${store.eta}</small>
          </div>`,
        )
        .on('click', () => setSelectedId(store.id))
        .addTo(group)

      if (isSelected) {
        marker.openPopup()
      }
    })

    if (filteredStores.length > 0) {
      map.fitBounds(circle.getBounds(), { padding: [20, 20] })
    }
  }, [filteredStores, maxDistanceKm, activeStore])

  return (
    <section className="campus-map-section">
      <div className="section-heading">
        <div>
          <span className="section-kicker">CAMPUS &amp; LOCAL FOOD + INSTAMART (MAX 25 KM)</span>
          <h2>Explore nearby kitchens &amp; Instamart pods</h2>
        </div>
        <div className="map-filter-controls">
          <div className="map-pill-group" role="group" aria-label="Filter by service type">
            <button type="button" className={channelFilter === 'all' ? 'active' : ''} onClick={() => setChannelFilter('all')}>All</button>
            <button type="button" className={channelFilter === 'food' ? 'active' : ''} onClick={() => setChannelFilter('food')}>Food</button>
            <button type="button" className={channelFilter === 'instamart' ? 'active' : ''} onClick={() => setChannelFilter('instamart')}>Instamart</button>
          </div>
          <div className="map-pill-group" role="group" aria-label="Filter by distance radius">
            {[5, 15, 25].map((km) => (
              <button key={km} type="button" className={maxDistanceKm === km ? 'active' : ''} onClick={() => setMaxDistanceKm(km)}>
                ≤ {km} km
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="campus-map-grid">
        <div className="campus-map-panel">
          <div className="campus-map-card" ref={mapContainerRef} aria-label="Interactive map around Amrita Vishwa Vidyapeetham Chennai Campus" />
          <div className="campus-map-footer-bar">
            <div className="campus-map-hub">
              <span className="campus-map-pin"><MapPin size={15} /></span>
              <div>
                <b>{AMRITA_CAMPUS.name}</b>
                <small>{AMRITA_CAMPUS.area} · Showing {filteredStores.length} partners within {maxDistanceKm} km</small>
              </div>
            </div>
            <div className="map-legend">
              <span><i className="legend-dot legend-campus" /> Campus</span>
              <span><i className="legend-dot legend-food" /> Food</span>
              <span><i className="legend-dot legend-instamart" /> Instamart</span>
            </div>
          </div>
        </div>

        <div className="nearby-restaurants">
          <div className="nearby-restaurants-heading">
            <span className="section-kicker">{dataSourceLabel || 'PARTNER STORES & PODS'}</span>
            <b>Nearby Food &amp; Instamart ({filteredStores.length})</b>
            <p>Click any kitchen or Instamart pod to inspect on the map or browse its items.</p>
          </div>

          <div className="nearby-store-list">
            {filteredStores.map((store) => {
              const isSelected = activeStore?.id === store.id
              const isInstamart = store.channel === 'instamart'
              return (
                <div
                  key={store.id}
                  className={`restaurant-option ${isSelected ? 'restaurant-option-active' : ''}`}
                >
                  <button
                    type="button"
                    className="restaurant-option-main"
                    onClick={() => setSelectedId(store.id)}
                  >
                    <span className={`restaurant-option-icon ${isInstamart ? 'is-instamart' : ''}`}>
                      {isInstamart ? <ShoppingBasket size={16} /> : <Utensils size={16} />}
                    </span>
                    <div>
                      <div className="store-name-line">
                        <b>{store.name}</b>
                        <span className={`store-type-badge ${isInstamart ? 'is-instamart' : ''}`}>
                          {isInstamart ? 'Instamart' : 'Food'}
                        </span>
                      </div>
                      <small>{store.area} · {store.distanceKm} km · {store.eta}</small>
                    </div>
                  </button>
                  <div className="restaurant-option-actions">
                    <button
                      type="button"
                      className="store-browse-btn"
                      onClick={() => onSelectStore(store.name)}
                    >
                      Order <ArrowRight size={13} />
                    </button>
                    <a
                      href={store.mapUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="store-ext-link"
                      aria-label={`Open ${store.name} in Google Maps`}
                    >
                      <ExternalLink size={13} />
                    </a>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      <p className="restaurant-data-note">
        Distances are calculated from Amrita Chennai Campus (13.2461° N, 80.0263° E) up to 25 km max range. Map tiles &copy;{' '}
        <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">OpenStreetMap contributors</a>.
      </p>
    </section>
  )
}
