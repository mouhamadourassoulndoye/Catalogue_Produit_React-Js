type ProduitProps = {
  title: string;
  price: number;
  description: string;
  image: string;
  category: string;
};
type Produit = {
  produit: ProduitProps;
};
const Produit = ({ produit }: Produit) => {
  return (
    <div>
      <div className="card w-96 bg-base-100 shadow-xl flex-col">
        <figure>
          <img src={produit.image} alt={produit.title} className="h-96 w-96" />
        </figure>
        <div className="card-body">
          <h2 className="card-title">{produit.title}</h2>
          <p>{produit.description}</p>
          <p className="text-lg font-bold text-primary-700">
            {produit.price} €
          </p>
          <div className="card-actions justify-end">
            <button className="btn btn-primary">Ajouter au panier</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Produit;
