import React, { Component } from "react";
import axios from "axios";

class PersonList extends Component {
  state = {
    persons: [],
  };

  componentDidMount() {
    axios.get("https://randomuser.me/api/?results=10").then((res) => {
      const persons = res.data.results;
      this.setState({ persons });
    });
  }

  render() {
    return (
      <div style={{ width: "925px", margin: "20px auto" }}>
        <h2
          style={{
            textAlign: "center",
            paddingTop: "25px",
            paddingBottom: "25px",
            backgroundColor: "#2E8B57",
          }}
        >
          User List
        </h2>
        <div style={{ width: "900px", margin: "auto" }}>
          {this.state.persons.map((p, index) => (
            <div
              key={index}
              style={{ marginBottom: "40px", border: "1px solid #ccc" }}
            >
              {/* ===== Top Green Bar ===== */}
              <div
                style={{
                  backgroundColor: "#048593ff",
                  boxShadow: "0 4px 8px 0 rgba(0, 0, 0, 0.2)",
                  padding: "10px",
                  color: "black",
                  fontWeight: "bold",
                  fontSize: "18px",
                }}
              >
                {p.name.first} {p.name.last} — {p.login.uuid}
              </div>

              {/* ===== Bottom Blue Section ===== */}
              <div
                style={{
                  backgroundColor: "#0097A7",
                  padding: "20px",
                  display: "flex",
                  color: "black",
                }}
              >
                {/* LEFT COLUMN — Picture + Button */}
                <div
                  style={{
                    width: "30%",
                    display: "flex",
                    flexDirection: "column",
                    textAlign: "center",
                    alignItems: "center",
                  }}
                >
                  <img
                    src={p.picture.large}
                    alt="profile"
                    style={{
                      borderRadius: "50%",
                      width: "250px",
                      height: "250px",
                      marginBottom: "15px",
                    }}
                  />

                  <button
                    style={{
                      backgroundColor: "#007bff",
                      border: "none",
                      padding: "8px 20px",
                      borderRadius: "6px",
                      color: "white",
                      cursor: "pointer",
                    }}
                  >
                    Details
                  </button>
                </div>

                {/* RIGHT COLUMN — User Info */}
                <div style={{ width: "70%", paddingLeft: "25px" }}>
                  <p>
                    <strong>User Name:</strong> {p.login.username}
                  </p>
                  <p>
                    <strong>Gender:</strong> {p.gender}
                  </p>
                  <p>
                    <strong>Time Zone Description:</strong>{" "}
                    {p.location.timezone.description}
                  </p>
                  <p>
                    <strong>Address:</strong>
                    {p.location.street.number} {p.location.street.name},
                    {p.location.city}, {p.location.state},{p.location.country} -{" "}
                    {p.location.postcode}
                  </p>
                  <p>
                    <strong>Email:</strong> {p.email}
                  </p>
                  <p>
                    <strong>Birth Date:</strong>
                    {new Date(p.dob.date).toLocaleDateString()}
                    <strong> (Age:</strong> {p.dob.age})
                  </p>
                  <p>
                    <strong>Register Date:</strong>
                    {new Date(p.registered.date).toLocaleDateString()}
                  </p>
                  <p>
                    <strong>Phone:</strong> {p.phone}
                  </p>
                  <p>
                    <strong>Cell:</strong> {p.cell}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }
}

export default PersonList;
