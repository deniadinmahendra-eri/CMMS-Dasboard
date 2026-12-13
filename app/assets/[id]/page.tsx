"use client";

import Link from "next/link";
import { useParams } from "next/navigation";

const assetData: Record<string, any> = {
  "26653": {
    id: "26653",
    name: "AHU Lantai 5",
    number: "GU/AHU/05/01",
    building: "Gedung Utama",
    floor: "Lantai 5",
    room: "AHU Room 01",
    category: "HVAC",
    equipmentType: "AHU",
    status: "Active",
  },
  "26654": {
    id: "26654",
    name: "FCU Lantai 5",
    number: "GU/FCU/05/01",
    building: "Gedung Utama",
    floor: "Lantai 5",
    room: "Ruang 501",
    category: "HVAC",
    equipmentType: "FCU",
    status: "Active",
  },
  "26655": {
    id: "26655",
    name: "Chiller 01",
    number: "GU/CH/01",
    building: "Gedung Utama",
    floor: "Basement",
    room: "Chiller Room",
    category: "HVAC",
    equipmentType: "Chiller",
    status: "Active",
  },
  "26717": {
    id: "26717",
    name: "Cooling Tower 01",
    number: "G/CT/01",
    building: "Gedung G",
    floor: "Rooftop",
    room: "Cooling Tower Area",
    category: "HVAC",
    equipmentType: "Cooling Tower",
    status: "Out of Service",
  },
};

export default function AssetDetailPage() {
  const params = useParams();

  const id = String(params.id);

  const asset = assetData[id];

  if (!asset) {
    return (
      <main className="asset-page">
        <Link href="/assets" className="back-link">
          ← Back to Asset Management
        </Link>

        <div className="asset-panel not-found">
          <h2>Asset Not Found</h2>
          <p>
            Asset dengan ID {id} belum tersedia pada data
            sementara.
          </p>
        </div>
      </main>
    );
  }

  return (
    <main className="asset-page">

      <div className="asset-detail-header">

        <div>
          <div className="breadcrumb">
            Asset Management / {asset.name}
          </div>

          <div className="detail-title-row">
            <div>
              <h1>{asset.name}</h1>

              <p>
                ID Asset: <strong>{asset.id}</strong>
              </p>
            </div>

            <span className="status-badge status-active">
              ● {asset.status}
            </span>
          </div>
        </div>

        <div className="detail-actions">
          <Link href="/assets" className="secondary-button">
            ← Back
          </Link>

          <button className="primary-button">
            Edit Asset
          </button>
        </div>

      </div>


      <section className="detail-grid">

        <div className="asset-panel detail-card">

          <div className="detail-card-header">
            <h2>Basic Information</h2>
          </div>

          <div className="detail-fields">

            <div>
              <span>Asset Name</span>
              <strong>{asset.name}</strong>
            </div>

            <div>
              <span>ID Asset</span>
              <strong>{asset.id}</strong>
            </div>

            <div>
              <span>No Asset</span>
              <strong>{asset.number || "—"}</strong>
            </div>

            <div>
              <span>Category</span>
              <strong>{asset.category}</strong>
            </div>

            <div>
              <span>Equipment Type</span>
              <strong>{asset.equipmentType}</strong>
            </div>

            <div>
              <span>Status</span>
              <strong>{asset.status}</strong>
            </div>

          </div>

        </div>


        <div className="asset-panel detail-card">

          <div className="detail-card-header">
            <h2>Location</h2>
          </div>

          <div className="detail-fields">

            <div>
              <span>Building</span>
              <strong>{asset.building}</strong>
            </div>

            <div>
              <span>Floor</span>
              <strong>{asset.floor}</strong>
            </div>

            <div>
              <span>Room</span>
              <strong>{asset.room}</strong>
            </div>

          </div>

        </div>

      </section>


      <section className="asset-panel detail-card">

        <div className="detail-card-header">
          <div>
            <h2>Technical Information</h2>
            <p>Equipment technical specification</p>
          </div>
        </div>

        <div className="detail-fields technical-fields">

          <div>
            <span>Manufacturer</span>
            <strong>—</strong>
          </div>

          <div>
            <span>Model</span>
            <strong>—</strong>
          </div>

          <div>
            <span>Serial Number</span>
            <strong>—</strong>
          </div>

          <div>
            <span>Installation Date</span>
            <strong>—</strong>
          </div>

        </div>

      </section>


      <section className="asset-panel detail-card">

        <div className="detail-card-header">
          <div>
            <h2>Maintenance</h2>
            <p>Maintenance information for this asset</p>
          </div>
        </div>

        <div className="maintenance-tabs">

          <button className="maintenance-tab active">
            Preventive Maintenance
          </button>

          <button className="maintenance-tab">
            Work Orders
          </button>

          <button className="maintenance-tab">
            Maintenance History
          </button>

          <button className="maintenance-tab">
            QR Code
          </button>

        </div>

        <div className="maintenance-placeholder">

          <strong>No maintenance records yet</strong>

          <p>
            PM schedule, work order, and maintenance history
            will appear here after the CMMS database is connected.
          </p>

        </div>

      </section>

    </main>
  );
}