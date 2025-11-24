import React from "react";
import { Link } from "react-router-dom";

// MUI Icons
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import PersonIcon from "@mui/icons-material/Person";
import StoreIcon from "@mui/icons-material/Store";


export default function Header() {
  return (
    <header style={styles.header}>
      <Link to="/" style={styles.logo}>Shopzy</Link>
 
      <div style={styles.iconGroup}>
        <Link to="/cart" style={styles.icon}>
          <ShoppingCartIcon style={{ fontSize: 26 }} />
        </Link>
  
      <a href="#ProductList" ><StoreIcon style = {{color:"black", fontSize:"26"}}/></a>
      <Link to="/profile" style={styles.icon}>
          <PersonIcon style={{ fontSize: 26 }} />
        </Link>
  
    
        
      </div>
    </header>
  );
}

const styles = {
  header: {
    width: "auto",
    padding: "12px 20px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    background: "white",
  },
  logo: {
    textDecoration: "none",
    color: "black",
    fontSize: "24px",
    fontWeight: "bold",
  },
  iconGroup: {
    display: "flex",
    gap: "20px",
  },
  icon: {
    fontSize: "22px",
    textDecoration: "none",
    color: "black",
    display: "flex",
    alignItems: "center",
  },
};
