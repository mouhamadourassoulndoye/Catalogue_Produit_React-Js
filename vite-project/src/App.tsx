import { useEffect, useState } from "react";
import Produit from "./composant/Produit";
import { Construction } from "lucide-react";

function App() {
  // État des produits et gestion API
  const [produit, setProduit] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Filtres
  const [searchTerm, setSearchTerm] = useState("");
  const [categories, setCategories] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState("all");

  // Produits filtrés
  const [filteredProducts, setFilteredProducts] = useState<any[]>([]);

  // Récupération des produits depuis l’API
  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((response) => {
        if (!response.ok) throw new Error("Network response was not ok");
        return response.json();
      })
      .then((data) => {
        setProduit(data);
        setLoading(false);
      })
      .catch((error) => {
        setError(error.message);
        setLoading(false);
      });
  }, []);

  // Extraire catégories uniques
  useEffect(() => {
    if (produit.length > 0) {
      const cats = Array.from(new Set(produit.map((p) => p.category)));
      setCategories(cats);
    }
  }, [produit]);

  // Appliquer les filtres (catégorie + recherche)
  useEffect(() => {
    let filtered = produit;

    if (selectedCategory !== "all") {
      filtered = filtered.filter((p) => p.category === selectedCategory);
    }

    if (searchTerm.trim() !== "") {
      filtered = filtered.filter((p) =>
        p.title.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFilteredProducts(filtered);
  }, [produit, selectedCategory, searchTerm]);

  // Gestion du chargement / erreurs
  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div className="container">
      <div className="flex flex-col justify-center items-center p-5 gap-4">
        {/* Zone titre */}
        <div className="w-5/6 border-4 border-dotted border-primary-700 rounded-xl shadow-lg bg-base-300 flex flex-row items-center gap-6 justify-center">
          <h1 className="text-5xl font-extrabold text-center text-primary-700 px-8 py-4">
            CATALOGUES PRODUIT
          </h1>
        </div>

        {/* Zone recherche + filtre */}
        <div className="w-5/6 rounded-xl shadow-lg bg-base-300 flex flex-row gap-3 p-3">
          <label className="input flex items-center gap-2 w-full">
            <svg
              className="h-5 w-5 opacity-50"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
            >
              <g
                strokeLinejoin="round"
                strokeLinecap="round"
                strokeWidth="2.5"
                fill="none"
                stroke="currentColor"
              >
                <circle cx="11" cy="11" r="8"></circle>
                <path d="m21 21-4.3-4.3"></path>
              </g>
            </svg>
            <input
              type="search"
              placeholder="Rechercher un produit..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-transparent outline-none"
            />
          </label>

          <select
            className="select select-bordered w-full max-w-xs"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
          >
            <option value="all">Toutes les catégories</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        {/* Zone affichage produits */}
        <div className="w-6/6 border-4 border-dotted border-primary-700 rounded-xl shadow-lg bg-base-300 flex flex-row gap-3 p-3 overflow-x-scroll">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((prod) => (
              <Produit key={prod.id} produit={prod} />
            ))
          ) : (
            <div className="flex flex-col items-center justify-center w-full py-10 space-y-3">
              <Construction className="h-10 w-10 text-primary-700" />
              <p className="text-xl font-bold text-primary-700">
                Aucun produit trouvé
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
