import React, { useState, useEffect } from "react";
import * as XLSX from "xlsx";
import { Helmet } from "react-helmet-async";

const stockPdfFiles = [
  { name: "STOCK (1).pdf", link: "/STOCK%20LIST%20PDF/STOCK%20(1).pdf" },
  { name: "stock update.pdf", link: "/STOCK%20LIST%20PDF/stock%20update.pdf" },
];

const stockExcelFiles = [
  { name: "Product Stock", link: "/product-stock.xls" },
  { name: "UPDATED STOCK LIST.xlsx", link: "/STOCK_LIST_PDF/UPDATED%20STOCK%20LIST.xlsx" },
  { name: "STOCK latest.xlsx", link: "/STOCK_LIST_PDF/STOCK%20latest.xlsx" },
  { name: "STOCK (1).xlsx", link: "/STOCK_LIST_PDF/STOCK%20(1).xlsx" },
];

const ProductStock = () => {
  const [excelData, setExcelData] = useState({});
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [categorySearch, setCategorySearch] = useState("");
  const [date, setDate] = useState("");
  const [selectedPdf, setSelectedPdf] = useState("");
  const [selectedExcel, setSelectedExcel] = useState(stockExcelFiles[0].link);
  const [quantityLabel, setQuantityLabel] = useState("Quantity");

  useEffect(() => {
    const fetchExcel = async () => {
      try {
        const response = await fetch(selectedExcel);
        if (!response.ok) {
          throw new Error(`Failed to load stock file: ${selectedExcel}`);
        }
        const arrayBuffer = await response.arrayBuffer();
        const workbook = XLSX.read(arrayBuffer, { type: "buffer" });

        const firstSheet = workbook.Sheets[workbook.SheetNames[0]];
        const firstSheetData = XLSX.utils.sheet_to_json(firstSheet, { header: 1 });
        const firstRow = firstSheetData[0] || [];
        const isLegacyLayout = firstRow[1]?.toString().trim().toUpperCase() === "DATE";
        const formatted = {};
        let parsedDate = "";
        let nextQuantityLabel = "Quantity";

        if (isLegacyLayout) {
          const dateCell = firstRow[2];
          if (typeof dateCell === "number") {
            const excelEpoch = new Date(1900, 0, dateCell - 1);
            parsedDate = excelEpoch.toLocaleDateString("en-GB", {
              day: "2-digit",
              month: "short",
              year: "numeric",
            });
          } else {
            parsedDate = dateCell || "";
          }

          let currentCategory = "";
          for (let i = 1; i < firstSheetData.length; i++) {
            const row = firstSheetData[i];
            if (!row || row.length === 0) continue;

            const [colA, , colC] = row;

            if (colA && !row[1] && !colC) {
              currentCategory = colA.trim();
              if (!formatted[currentCategory]) formatted[currentCategory] = [];
              continue;
            }

            if (currentCategory && colA && colC) {
              formatted[currentCategory].push({
                name: colA.toString().trim(),
                quantity: colC.toString().replace(/NOS/i, "").trim(),
              });
            }
          }
        } else {
          const sheetRows = workbook.SheetNames.map((sheetName) => ({
            sheetName,
            rows: XLSX.utils.sheet_to_json(workbook.Sheets[sheetName], { header: 1 }),
          }));
          const allHeaders = sheetRows.flatMap(({ rows }) =>
            (rows[0] || []).map((header) => header?.toString().trim().toUpperCase() || "")
          );
          const quantityHeaderOptions = [
            { matches: "AVAILABLE  QUANTITY", label: "Available Quantity" },
            { matches: "AVAILABLE QUANTITY", label: "Available Quantity" },
            { matches: "PHYSICAL QTY", label: "Physical Quantity" },
            { matches: "ERP QUANTITY", label: "ERP Quantity" },
            { matches: "BALANCE", label: "Balance" },
          ];
          const selectedQuantityHeader = quantityHeaderOptions.find(({ matches }) =>
            allHeaders.some((header) => header.replace(/\s+/g, " ").includes(matches.replace(/\s+/g, " ")))
          );
          if (selectedQuantityHeader) nextQuantityLabel = selectedQuantityHeader.label;

          for (const { sheetName, rows } of sheetRows) {
            if (rows.length < 2) continue;

            const headers = (rows[0] || []).map(
              (header) => header?.toString().trim().toUpperCase() || ""
            );
            const nameIndex = headers.findIndex((header) => header.includes("ITEM NAME"));
            const resolvedNameIndex = nameIndex >= 0 ? nameIndex : 1;
            const quantityIndex = quantityHeaderOptions
              .map(({ matches }) => headers.findIndex((header) =>
                header.replace(/\s+/g, " ").includes(matches.replace(/\s+/g, " "))
              ))
              .find((index) => index >= 0);

            formatted[sheetName] = rows.slice(1).reduce((items, row) => {
              const name = row[resolvedNameIndex]?.toString().replace(/\s+/g, " ").trim();
              if (!name) return items;

              items.push({
                name,
                quantity: quantityIndex === undefined
                  ? ""
                  : (row[quantityIndex]?.toString().replace(/NOS/i, "").trim() || ""),
              });
              return items;
            }, []);
          }
        }

        const allCategories = Object.keys(formatted);
        setDate(parsedDate || "No Date Found");
        setExcelData(formatted);
        setCategories(allCategories);
        setSelectedCategory(allCategories[0] || "");
        setQuantityLabel(nextQuantityLabel);
      } catch (err) {
        console.error("Error loading Excel:", err);
      }
    };

    fetchExcel();
  }, [selectedExcel]);

  const filteredCategories = categories.filter((cat) =>
    cat.toLowerCase().includes(categorySearch.toLowerCase())
  );

  // ✅ Filter out products with empty or zero quantity
  const products = (excelData[selectedCategory] || []).filter((item) => {
    const qty = item.quantity?.toString().trim().toLowerCase();
    return qty && qty !== "0" && qty !== "0 nos";
  });

  return (
    <main className="max-w-7xl mx-auto px-6 py-12 sm:py-16 font-sans text-gray-900">
      <Helmet>
        <title>Product Stock Status | RF Connector - Synergy Telecom</title>
        <meta
          name="description"
          content="Check the latest stock status of RF components, cable assemblies, connectors, and more at Panacea Telecom."
        />
        <meta
          name="keywords"
          content="RF stock, connector availability, RF cable stock, Panacea Telecom stock list, telecom components"
        />
        <meta property="og:title" content="Product Stock Status | RF Connector - Synergy Telecom" />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="Panaceatic Synergy Telecom stock" />
        <meta property="og:url" content="https://panaceaticsynergy.com/product-stock" />
      </Helmet>

      {/* Title */}
      <div className="text-center mb-12">
        <h1 className="text-5xl font-extrabold text-blue-900 tracking-tight">
          Product Stock Status
        </h1>
        <div className="mt-4 w-24 h-1 bg-blue-600 mx-auto rounded-full"></div>
        {date && (
          <p className="mt-4 text-gray-700 text-lg font-medium">
            Data Last Updated: <span className="text-black font-bold">{date}</span>
          </p>
        )}
        <div className="mt-6 max-w-md mx-auto text-left">
          <label htmlFor="stock-pdf" className="block text-lg font-bold text-gray-800 mb-2">
            Select a PDF file
          </label>
          <select
            id="stock-pdf"
            value={selectedPdf}
            onChange={(e) => setSelectedPdf(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg text-gray-900 font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 shadow-sm"
          >
            <option value="">Choose a PDF</option>
            {stockPdfFiles.map((file) => (
              <option key={file.link} value={file.link}>
                {file.name}
              </option>
            ))}
          </select>
          {selectedPdf && (
            <a
              href={selectedPdf}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-3 px-5 py-3 bg-blue-700 text-white font-bold rounded-lg shadow-md hover:bg-blue-800 transition-colors"
            >
              Open PDF
            </a>
          )}
        </div>
      </div>

      {/* Category Controls */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
        {/* Search Input */}
        <div className="bg-white p-6 shadow-lg rounded-xl border border-gray-200">
          <label className="block text-lg font-bold text-gray-800 mb-2">
            🔍 Search Category
          </label>
          <input
            type="text"
            placeholder="e.g. CABLES, ANTENNAS..."
            value={categorySearch}
            onChange={(e) => setCategorySearch(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 font-semibold text-base shadow-sm"
          />
        </div>

        {/* Dropdown */}
        <div className="bg-white p-6 shadow-lg rounded-xl border border-gray-200">
          <label className="block text-lg font-bold text-gray-800 mb-2">
            📂 Select Category
          </label>
          <select
            value={selectedCategory}
            onChange={(e) => {
              setSelectedCategory(e.target.value);
            }}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg text-gray-900 font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 shadow-sm"
          >
            {filteredCategories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>

        <div className="bg-white p-6 shadow-lg rounded-xl border border-gray-200">
          <label htmlFor="stock-excel" className="block text-lg font-bold text-gray-800 mb-2">
            📊 Select Excel File
          </label>
          <select
            id="stock-excel"
            value={selectedExcel}
            onChange={(e) => setSelectedExcel(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg text-gray-900 font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 shadow-sm"
          >
            {stockExcelFiles.map((file) => (
              <option key={file.link} value={file.link}>
                {file.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white shadow-2xl rounded-2xl overflow-x-auto border border-gray-200">
        <table className="min-w-full table-auto border-collapse">
          <thead className="bg-blue-800 text-white">
            <tr>
              <th className="text-left px-6 py-4 text-lg font-bold tracking-wide">📦 Product</th>
              <th className="text-left px-6 py-4 text-lg font-bold tracking-wide">📊 {quantityLabel}</th>
            </tr>
          </thead>
          <tbody className="text-gray-900 text-base font-medium">
            {products.length === 0 ? (
              <tr>
                <td colSpan="2" className="px-6 py-6 text-center text-gray-500">
                  No products available in this category.
                </td>
              </tr>
            ) : (
              products.map((item, index) => (
                <tr
                  key={index}
                  className={`${
                    index % 2 === 0 ? "bg-gray-50" : "bg-white"
                  } hover:bg-blue-50 transition-all duration-150`}
                >
                  <td className="px-6 py-4">{item.name}</td>
                  <td className="px-6 py-4 font-semibold text-blue-900">{item.quantity}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </main>
  );
};

export default ProductStock;
