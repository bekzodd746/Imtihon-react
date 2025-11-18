import React from "react";

export default function App() {
  const data = [
    {
      name: "Jane Cooper",
      company: "Microsoft",
      phone: "(225) 555-0118",
      email: "jane@microsoft.com",
      country: "United States",
      status: "active",
    },
    {
      name: "Floyd Miles",
      company: "Yahoo",
      phone: "(205) 555-0100",
      email: "floyd@yahoo.com",
      country: "Kiribati",
      status: "inactive",
    },
    {
      name: "Ronald Richards",
      company: "Adobe",
      phone: "(302) 555-0107",
      email: "ronald@adobe.com",
      country: "Israel",
      status: "inactive",
    },
    {
      name: "Marina McKinney",
      company: "Tesla",
      phone: "(252) 555-0126",
      email: "marina@tesla.com",
      country: "Iran",
      status: "active",
    },
    {
      name: "Jerome Bell",
      company: "Google",
      phone: "(629) 555-0129",
      email: "jerome@google.com",
      country: "Reunion",
      status: "active",
    },
    {
      name: "Kathryn Murphy",
      company: "Microsoft",
      phone: "(406) 555-0120",
      email: "kathryn@microsoft.com",
      country: "Curaçao",
      status: "active",
    },
    {
      name: "Jacob Jones",
      company: "Yahoo",
      phone: "(289) 555-0112",
      email: "jacob@yahoo.com",
      country: "Brazil",
      status: "active",
    },
    {
      name: "Kristin Watson",
      company: "Facebook",
      phone: "(704) 555-0127",
      email: "kristin@facebook.com",
      country: "Åland Islands",
      status: "inactive",
    },
  ];

  return (
    <div className="p-6">
       
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            <th style={{ border: '1px solid black', padding: '8px' }}>Name</th>
            <th style={{ border: '1px solid black', padding: '8px' }}>Company</th>
            <th style={{ border: '1px solid black', padding: '8px' }}>Phone</th>
            <th style={{ border: '1px solid black', padding: '8px' }}>Email</th>
            <th style={{ border: '1px solid black', padding: '8px' }}>Country</th>
            <th style={{ border: '1px solid black', padding: '8px' }}>Status</th>
          </tr>
        </thead>
        <tbody>
          {data.map((item, index) => (
            <tr key={index}>
              <td style={{ border: '1px solid black', padding: '8px' }}>{item.name}</td>
              <td style={{ border: '1px solid black', padding: '8px' }}>{item.company}</td>
              <td style={{ border: '1px solid black', padding: '8px' }}>{item.phone}</td>
              <td style={{ border: '1px solid black', padding: '8px' }}>{item.email}</td>
              <td style={{ border: '1px solid black', padding: '8px' }}>{item.country}</td>
              <button style={{  background: item.status > 'active' ? "red" : "green"}}>{item.status}</button>
              
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}