import { useEffect, useState } from "react";
import data from "../data/indonesia_regions.json";

const FrontendAssessment = () => {

  const provinces = data.provinces;
  const regencies = data.regencies;
  const districts = data.districts;
  
  const getSavedFilter = () => {
    const saved = localStorage.getItem("regionFilter");
    return saved ? JSON.parse(saved) : {};
    };

  const saved = getSavedFilter();

  const [province, setProvince] = useState(saved.province || "");
  const [regency, setRegency] = useState(saved.regency || "");
  const [district, setDistrict] = useState(saved.district || "");


  // restore state after refresh
  useEffect(() => {
    let dataLocalStorage = localStorage.getItem("regionFilter");
    const saved = JSON.parse(dataLocalStorage!);
    if (saved) {
      setProvince(saved.province || "");
      setRegency(saved.regency || "");
      setDistrict(saved.district || "");
    }
  }, []);

  // save state
  useEffect(() => {
    localStorage.setItem(
      "regionFilter",
      JSON.stringify({ province, regency, district })
    );
  }, [province, regency, district]);

  const selectedProvince = provinces.find((p) => p.name === province);
  const selectedRegency = regencies.find((r) => r.name === regency);
  const filteredRegencies = selectedProvince ? regencies.filter((r) => r.province_id === selectedProvince.id) : [];
  const filteredDistricts = selectedRegency ? districts.filter((d) => d.regency_id === selectedRegency.id) : [];

  const handleProvinceChange = (e: string) => {
    setProvince(e);
    setRegency("");
    setDistrict("");
  };

  const handleRegencyChange = (e: string) => {
    setRegency(e);
    setDistrict("");
  };

  const handleDistrictChange = (e: string) => {
    setDistrict(e);
  }

  const reset = () => {
    setProvince("");
    setRegency("");
    setDistrict("");
    localStorage.removeItem("regionFilter");
  };

  return (
    <div className="flex w-screen h-screen bg-gray-100">
      <aside className="w-80 bg-white border-r p-6">
        <h2 className="text-lg font-semibold mb-6">
          Frontend Assessment
        </h2>
        <p className="text-xs text-gray-400 mb-4 tracking-widest">
          FILTER WILAYAH
        </p>
        <div className="mb-4">
          <label className="text-sm text-gray-500">
            PROVINSI
          </label>
            <SelectOption
                value={province}
                name="province"
                onChange={handleProvinceChange}
                filteredOptions={provinces}
                label="Provinsi"
            />
        </div>
        <div className="mb-4">
          <label className="text-sm text-gray-500">
            KOTA/KABUPATEN
          </label>
          <SelectOption
            value={regency}
            name="regency"
            onChange={handleRegencyChange}
            filteredOptions={filteredRegencies}
            label="Kota/Kabupaten"
          />
        </div>
        <div className="mb-6">
          <label className="text-sm text-gray-500">
            KECAMATAN
          </label>
          <SelectOption
            value={district}
            name="district"
            onChange={handleDistrictChange}
            filteredOptions={filteredDistricts}
            label="Kecamatan"
          />
        </div>
        <button
          onClick={reset}
          className="w-full border border-blue-500 text-blue-500 rounded-lg py-2 hover:bg-blue-50"
        >
          RESET
        </button>
      </aside>
      <Breadcrumb province={province} regency={regency} district={district} />
    </div>
  );
};

export default FrontendAssessment;


interface BreadcrumbProps {
  province: string, 
  regency: string,
  district: string
}

const Breadcrumb = ({ province, regency, district }: BreadcrumbProps) => {
  return (
        <main className="flex-1 flex flex-col items-center justify-center text-center">
            <div className="breadcrumb absolute top-6 text-sm text-gray-400">
                 Indonesia &gt; {province || "-"} &gt; {regency || "-"} &gt; {district || "-"}
            </div>
            <div className="mb-10">
                <p className="text-xs tracking-widest text-blue-400 mb-2">PROVINSI</p>
                <h1 className="text-5xl font-bold text-gray-800">{province || "-"}</h1>
            </div>
            <div className="text-gray-300 text-3xl mb-10">↓</div>
            <div className="mb-10">
                <p className="text-xs tracking-widest text-blue-400 mb-2">KOTA / KABUPATEN</p>
                <h1 className="text-4xl font-bold text-gray-800">{regency || "-"}</h1>
            </div>
            <div className="text-gray-300 text-3xl mb-10">↓</div>
            <div>
                <p className="text-xs tracking-widest text-blue-400 mb-2">KECAMATAN</p>
                <h1 className="text-3xl font-bold text-gray-800">{district || "-"}</h1>
            </div>
        </main>
    )
}


interface SelectOptionProps {
  value: string;
  name: string;
  onChange: (value: string) => void;
  filteredOptions: { id: number; name: string }[];
  label: string;
}

const SelectOption = ({
  value,
  name,
  onChange,
  filteredOptions,
  label,
}: SelectOptionProps) => {
    function handleOnChange(e: React.ChangeEvent<HTMLSelectElement>) {
        onChange(e.target.value);
    }
    return (
        <select
            name={name}
            value={value}
            onChange={handleOnChange}
            className="w-full mt-2 border rounded-lg p-2"
        >
            <option value="" disabled>Pilih {label}</option>
            {filteredOptions.map((option) => (
                <option key={option.id} value={option.name}>
                    {option.name}
                </option>
            ))}
        </select>
    );
};