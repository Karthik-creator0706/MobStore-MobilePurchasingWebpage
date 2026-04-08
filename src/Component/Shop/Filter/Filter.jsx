import React from "react";
import "./Filter.css";

function Filter() {
  return (
    <>
      <div className="filter">
        <div className="filter-top">
          <h2>Filters</h2>
        </div>
        <div className="filter1">
          <h4 className="filter-a">Brands</h4>
          <form>
            <div className="filter-b">
              <input type="checkbox" id="brand1" name="brand1" value="Apple" />
              <label for="brand1" className="filter-hov"> Apple</label>
              <br />
              <input
                type="checkbox"
                id="brand2"
                name="brand2"
                value="Samsung"
              />
              <label for="brand2" className="filter-hov"> Samsung</label>
              <br />
              <input type="checkbox" id="brand3" name="brand3" value="Vivo" />
              <label for="brand3" className="filter-hov"> Vivo</label>
              <br />
              <input type="checkbox" id="brand4" name="brand4" value="IQOO" />
              <label for="brand4" className="filter-hov"> IQOO</label>
              <br />
              <input
                type="checkbox"
                id="brand5"
                name="brand5"
                value="Oneplus"
              />
              <label for="brand5" className="filter-hov"> Oneplus</label>
              <br />
              <input type="checkbox" id="brand6" name="brand6" value="Realme" />
              <label for="brand6" className="filter-hov"> Realme</label>
              <br />
              <input type="checkbox" id="brand7" name="brand7" value="Xiaomi" />
              <label for="brand7" className="filter-hov"> Xiaomi</label>
              <br />
              <input type="checkbox" id="brand8" name="brand8" value="Asus" />
              <label for="brand8" className="filter-hov"> Asus</label>
              <br />
              <input
                type="checkbox"
                id="brand9"
                name="brand9"
                value="Nothing"
              />
              <label for="brand9" className="filter-hov"> Nothing</label>
              <br />
              <input
                type="checkbox"
                id="brand10"
                name="brand10"
                value="Google"
              />
              <label for="brand10" className="filter-hov"> Google</label>
              <br />
              <br />
            </div>
            <div>
              <input type="submit" value="Submit" className="filter-c" />
            </div>
          </form>
        </div>
        <div className="filter-2">
          <h4 className="filter-d">Ram</h4>
          <div className="filter-e">
            <p className="ram1">4GB</p>
            <p className="ram2">6GB</p>
            <p className="ram3">8GB</p>
          </div>
          <div className="filter-f">
            <p className="ram4">12GB</p>
            <p className="ram5">16GB</p>
          </div>
        </div>

        <div className="filter-2">
          <h4 className="filter-d">Rom</h4>
          <div className="filter-g">
            <p className="rom1">32GB</p>
            <p className="rom2">64GB</p>
            <p className="rom3">128GB</p>
          </div>
          <div className="filter-f">
            <p className="rom4">256GB</p>
            <p className="rom5">512GB</p>
          </div>
        </div>
        </div>
    </>
  );
}

export default Filter;
