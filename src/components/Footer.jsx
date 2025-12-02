import React from "react";
export default function Footer(){
  return (
    <footer className="footer">
      <div className="container">
        <div 
        style={{            
            maxWidth:1000,
            margin:"0 auto"}}>
          <div style={{display:"flex", justifyContent:"space-between", alignItems:"center", gap:24, flexWrap:"wrap"}}>
            <div>
              <h3 style={{margin:0}}>CarBuzz</h3>
              <div className="small">heare you can book cars for your trip!</div>
            </div>
            <div className="small">© {new Date().getFullYear()} Car Buzz</div>
          </div>
        </div>
      </div>
    </footer>
  );
}
