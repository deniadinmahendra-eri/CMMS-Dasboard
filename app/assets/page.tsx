"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

type AssetStatus = "Active" | "Out of Service" | "Retired";

type Asset = {
  id: string;
  name: string;
  number: string;
  building: string;
  floor: string;
  room: string;
  category: string;
  equipmentType: string;
  status: AssetStatus;
};

const assets: Asset[] = [
  {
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
  {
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
  {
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
  {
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
  {
    id: "26718",
    name: "Trafo 01",
    number: "G/BS/TF/01",
    building: "Gedung G",
    floor: "Basement",
    room: "Electrical Room",
    category: "Electrical",
    equipmentType: "Transformer",
    status: "Active",
  },
  {
    id: "26719",
    name: "Jockey Pump 01",
    number: "G/BS/J/01",
    building: "Gedung SDA",
    floor: "Basement",
    room: "Pump Room",
    category: "Plumbing",
    equipmentType: "Jockey Pump",
    status: "Active",
  },
  {
    id: "26720",
    name: "Genset 01",
    number: "G/GEN/01",
    building: "Gedung GSG",
    floor: "Basement",
    room: "Genset Room",
    category: "Electrical",
    equipmentType: "Generator Set",
    status: "Active",
  },
  {
    id: "26721",
    name: "Smoke Detector 01",
    number: "SDA/FA/SD/01",
    building: "Gedung SDA",
    floor: "Lantai 3",
    room: "Ruang 301",
    category: "Fire Safety",
    equipmentType: "Smoke Detector",
    status: "Retired",
  },
];

const statusClass: Record<AssetStatus, string> = {
  Active: "status-active",
  "Out of Service": "status-warning",
  Retired: "status-retired",
};

export default function AssetsPage() {
  const [search, setSearch] = useState("");
  const [building, setBuilding] = useState("All Buildings");
  const [category, setCategory] = useState("All Categories");
  const [status, setStatus] = useState("All Status");

  const filteredAssets = useMemo(() => {
    return assets.filter((asset) => {
      const keyword = search.toLowerCase();

      const matchesSearch =
        asset.id.toLowerCase().includes(keyword) ||
        asset.name.toLowerCase().includes(keyword) ||
        asset.number.toLowerCase().includes(keyword) ||
        asset.room.toLowerCase().includes(keyword);

      const matchesBuilding =
        building === "All Buildings" || asset.building === building;

      const matchesCategory =
        category === "All Categories" || asset.category === category;

      const matchesStatus =
        status === "All Status" || asset.status === status;

      return (
        matchesSearch &&
        matchesBuilding &&
        matchesCategory &&
        matchesStatus
      );
    });
  }, [search, building, category, status]);

  return (
    <main className="asset-page">
      <div className="asset-page-header">
        <div>
          <div className="breadcrumb">
            Dashboard / Asset Management
          </div>

          <h1>Asset Management</h1>

          <p>
            Manage, monitor, and maintain all registered
            engineering assets.
          </p>
        </div>

        <button className="primary-button">
          + Add Asset
        </button>
      </div>

      <div className="asset-summary">
        <div className="asset-summary-card">
          <span>Total Assets</span>
          <strong>1,247</strong>
          <small>All registered assets</small>
        </div>

        <div className="asset-summary-card">
          <span>Active</span>
          <strong>1,188</strong>
          <small>Currently operating</small>
        </div>

        <div className="asset-summary-card">
          <span>Out of Service</span>
          <strong>42</strong>
          <small>Require attention</small>
        </div>

        <div className="asset-summary-card">
          <span>Retired</span>
          <strong>17</strong>
          <small>Historical assets</small>
        </div>
      </div>

      <section className="asset-panel">
        <div className="asset-toolbar">
          <div>
            <h2>Asset List</h2>

            <p>
              Showing {filteredAssets.length} sample assets
            </p>
          </div>

          <button className="secondary-button">
            Export
          </button>
        </div>

        <div className="asset-filters">
          <input
            className="asset-search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search ID, asset name, number, room..."
          />

          <select
            value={building}
            onChange={(e) => setBuilding(e.target.value)}
          >
            <option>All Buildings</option>
            <option>Gedung Utama</option>
            <option>Gedung G</option>
            <option>Gedung GSG</option>
            <option>Gedung SDA</option>
          </select>

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option>All Categories</option>
            <option>HVAC</option>
            <option>Electrical</option>
            <option>Plumbing</option>
            <option>Fire Safety</option>
          </select>

          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <option>All Status</option>
            <option>Active</option>
            <option>Out of Service</option>
            <option>Retired</option>
          </select>
        </div>

        <div className="asset-table-wrapper">
          <table className="asset-table">
            <thead>
              <tr>
                <th>ID Asset</th>
                <th>Asset</th>
                <th>No Asset</th>
                <th>Building</th>
                <th>Location</th>
                <th>Equipment Type</th>
                <th>Status</th>
                <th></th>
              </tr>
            </thead>

            <tbody>
              {filteredAssets.map((asset) => (
                <tr key={asset.id}>
                  <td>
                    <Link
                      href={`/assets/${asset.id}`}
                      className="asset-link"
                    >
                      <strong>{asset.id}</strong>
                    </Link>
                  </td>

                  <td>
                    <Link
                      href={`/assets/${asset.id}`}
                      className="asset-link"
                    >
                      <div className="asset-name">
                        {asset.name}
                      </div>

                      <small>{asset.category}</small>
                    </Link>
                  </td>

                  <td>
                    {asset.number || "—"}
                  </td>

                  <td>
                    {asset.building}
                  </td>

                  <td>
                    <div>{asset.floor}</div>
                    <small>{asset.room}</small>
                  </td>

                  <td>
                    {asset.equipmentType}
                  </td>

                  <td>
                    <span
                      className={`status-badge ${
                        statusClass[asset.status]
                      }`}
                    >
                      {asset.status}
                    </span>
                  </td>

                  <td>
                    <button className="row-menu">
                      ⋮
                    </button>
                  </td>
                </tr>
              ))}

              {filteredAssets.length === 0 && (
                <tr>
                  <td colSpan={8}>
                    <div className="empty-state">
                      No assets found.
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}