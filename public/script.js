// Liste de livres
const livres = [
    { nom: "Livre 1", prix: 15, image: "https://via.placeholder.com/250x350?text=Livre+1", resume: "Résumé rapide du Livre 1" },
    { nom: "Livre 2", prix: 20, image: "https://via.placeholder.com/250x350?text=Livre+2", resume: "Résumé rapide du Livre 2" },
    { nom: "Livre 3", prix: 18, image: "https://via.placeholder.com/250x350?text=Livre+3", resume: "Résumé rapide du Livre 3" },
    // Ajoute autant de livres que tu veux ici
];

// Fonction pour afficher les livres dans la page
function afficherLivres() {
    const grid = document.getElementById("grid-livres");
    livres.forEach(livre => {
        const card = document.createElement("div");
        card.className = "card";
        card.innerHTML = `
            <img src="${livre.image}" alt="${livre.nom}">
            <h3>${livre.nom}</h3>
            <p>${livre.resume}</p>
            <p class="price">${livre.prix} €</p>
            <button onclick="ajouterAuPanier('${livre.nom}', ${livre.prix})">Ajouter au panier</button>
        `;
        grid.appendChild(card);
    });
}

// Appeler la fonction pour générer les cartes au chargement
afficherLivres();



let panier = [];
let total = 0;

function ajouterAuPanier(name, price) {
  panier.push({ name, price });
  total += price;
  document.getElementById('count').innerText = panier.length;
  mettreAJourPanier();
}

function mettreAJourPanier() {
  const liste = document.getElementById('liste-panier');
  liste.innerHTML = '';
  panier.forEach(item => {
    const li = document.createElement('li');
    li.textContent = `${item.name} - ${item.price} €`;
    liste.appendChild(li);
  });
  document.getElementById('total').innerText = `Total : ${total} €`;

  if (panier.length > 0) {
    document.getElementById('paiement').style.display = 'block';
  } else {
    document.getElementById('paiement').style.display = 'none';
  }
}

// Paiement Stripe
const stripe = Stripe("pk_test_51SaIQSAnqIe9ORsBVqJD3qcoCfyOzExOfsJ0t8THkMJtTWFKSKgR99TO6znfjYEqQhfjCap26S05Gujds8VwRhsZ00HgXDN2wX"); // ta clé publique test

async function payer() {
  if (panier.length === 0) return alert("Votre panier est vide !");
  const response = await fetch('/create-checkout-session', {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({ items: panier })
  });
  const session = await response.json();
  const result = await stripe.redirectToCheckout({ sessionId: session.id });
  if (result.error) alert(result.error.message);
}


