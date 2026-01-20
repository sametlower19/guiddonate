
const products = [
  {"title":"UNBAN","price":"300","imageUrl":"https://cdn.shopier.app/pictures_mid/devilmaycry5_dea1b571b234e3035ac0791b745e8620.png"},
  {"title":"OYUN İÇİ REKLAM","price":"3.000","imageUrl":"https://cdn.shopier.app/pictures_mid/devilmaycry5_09ebb3bc5c91d6801d2ff112ac0728cb.png"},
  {"title":"DİSCORD REKLAM","price":"1.500","imageUrl":"https://cdn.shopier.app/pictures_mid/devilmaycry5_410ec51a98a0220d8f12c570626f6bff.png"},
  {"title":"UNMUTE","price":"200","imageUrl":"https://cdn.shopier.app/pictures_mid/devilmaycry5_3862af14daa0cc1fd5cd7a7640609667.png"},
  {"title":"KİLL FEED","price":"200","imageUrl":"https://cdn.shopier.app/pictures_mid/devilmaycry5_959abef0227e6e16b34d5474190199da.png"},
  {"title":"BLACKLİST UNBAN","price":"999","imageUrl":"https://cdn.shopier.app/pictures_mid/devilmaycry5_c28bd3016c4f7419caef607faac72232.png"},
  {"title":"NORMAL PED","price":"350","imageUrl":"https://cdn.shopier.app/pictures_mid/devilmaycry5_ab3fcf5cc5df507f4b4d10e4f76c849c.png"},
  {"title":"KİLL MESAJ","price":"300","imageUrl":"https://cdn.shopier.app/pictures_mid/devilmaycry5_4568c3b072dce5ff003ff5a1416baf7e.png"},
  {"title":"EFFECT MENU","price":"600","imageUrl":"https://cdn.shopier.app/pictures_mid/devilmaycry5_bd52a3e51769c9593ddb36e402dbc95a.png"},
  {"title":"BMW İ8","price":"1.500","imageUrl":"https://cdn.shopier.app/pictures_mid/devilmaycry5_034030a96420e626fbc1addbdffa2f1c.png"},
  {"title":"GunRp Lambo","price":"1.000","imageUrl":"https://cdn.shopier.app/pictures_mid/devilmaycry5_1273745a5b0f426618eea404f199b1c1.png"},
  {"title":"Skyline","price":"1.000","imageUrl":"https://cdn.shopier.app/pictures_mid/devilmaycry5_24cb28ff348dc8a1674c5cd94d502c90.png"},
  {"title":"BMW M4","price":"700","imageUrl":"https://cdn.shopier.app/pictures_mid/devilmaycry5_afa9741545fdd3950b42ba42a3127ae4.png"},
  {"title":"SUPRA","price":"500","imageUrl":"https://cdn.shopier.app/pictures_mid/devilmaycry5_9190317cc91ecb2a06a4037a9ece370f.png"},
  {"title":"animekizi","price":"3.500","imageUrl":"https://cdn.shopier.app/pictures_mid/devilmaycry5_1c21a664279e0a1a1ab12f358fada3de.png"},
  {"title":"Gawr Gura","price":"3.500","imageUrl":"https://cdn.shopier.app/pictures_mid/devilmaycry5_7922b34c97745b3bee8bfe81633992f1.png"},
  {"title":"Ganyu","price":"3.500","imageUrl":"https://cdn.shopier.app/pictures_mid/devilmaycry5_52d922669104f9c197f4bc74545ef009.png"},
  {"title":"Underling","price":"2.500","imageUrl":"https://cdn.shopier.app/pictures_mid/devilmaycry5_cc510953c16def54fc7bde735b4135c7.png"},
  {"title":"Captain","price":"2.500","imageUrl":"https://cdn.shopier.app/pictures_mid/devilmaycry5_609f599308776fe5141455a025a3be59.png"},
  {"title":"Ethel","price":"2.000","imageUrl":"https://cdn.shopier.app/pictures_mid/devilmaycry5_909dc9b94e7698a2fd27da937fcd8b62.png"},
  {"title":"Vendetta","price":"1.500","imageUrl":"https://cdn.shopier.app/pictures_mid/devilmaycry5_900d09601736ae509377b6fffe8d5296.png"},
  {"title":"Mona","price":"1.500","imageUrl":"https://cdn.shopier.app/pictures_mid/devilmaycry5_762028d45b6a3c26f0911383fe1e0b47.png"},
  {"title":"Arce","price":"750","imageUrl":"https://cdn.shopier.app/pictures_mid/devilmaycry5_f7c6040a20a2c066eaddb6cc7eb7da37.png"},
  {"title":"SPİDERMAN","price":"1.500","imageUrl":"https://cdn.shopier.app/pictures_mid/devilmaycry5_0c3cace5025ec03a7a5f0e413601930c.png"},
  {"title":"Ninja","price":"1.500","imageUrl":"https://cdn.shopier.app/pictures_mid/devilmaycry5_77cdbc50b806ff684ad3b879ed77f0cf.png"},
  {"title":"Fischer","price":"1.500","imageUrl":"https://cdn.shopier.app/pictures_mid/devilmaycry5_c64b6da93f55204feb59d6fad175b8b8.png"},
  {"title":"Yoimiya","price":"1.500","imageUrl":"https://cdn.shopier.app/pictures_mid/devilmaycry5_ef4edfa8d4c917e0a83bb13abcc39579.png"},
  {"title":"Bunny Girl","price":"1.500","imageUrl":"https://cdn.shopier.app/pictures_mid/devilmaycry5_34b452dfe579c383f619d178a28ba9fd.png"},
  {"title":"Elise","price":"1.500","imageUrl":"https://cdn.shopier.app/pictures_mid/devilmaycry5_80aa8220e03c8455abd7c73b86c4db58.png"},
  {"title":"Jinx","price":"500","imageUrl":"https://cdn.shopier.app/pictures_mid/devilmaycry5_72aa73ca26f93b5b34ffd2c68e12b319.png"},
  {"title":"Maid","price":"1.500","imageUrl":"https://cdn.shopier.app/pictures_mid/devilmaycry5_3881c4e76203fef6313b35c469c75777.png"},
  {"title":"Yon","price":"1.000","imageUrl":"https://cdn.shopier.app/pictures_mid/devilmaycry5_d0141f053882921305757831ba9c0aef.png"},
  {"title":"Spiderwomen","price":"1.000","imageUrl":"https://cdn.shopier.app/pictures_mid/devilmaycry5_734f0055daf6926aa5b9fce3afd5ed6f.png"},
  {"title":"2077 Female","price":"1.000","imageUrl":"https://cdn.shopier.app/pictures_mid/devilmaycry5_017da9c39a8c6c5dda8c11e6bc09dd9e.png"},
  {"title":"Maychelle","price":"1.250","imageUrl":"https://cdn.shopier.app/pictures_mid/devilmaycry5_5485756ce09605e7bea47b3616e01521.png"},
  {"title":"Sally","price":"800","imageUrl":"https://cdn.shopier.app/pictures_mid/devilmaycry5_97e1b5df44f739fff7fa5fd997feb112.png"},
  {"title":"Tifa","price":"750","imageUrl":"https://cdn.shopier.app/pictures_mid/devilmaycry5_fdeb1ca9b6077114d0332ac0eaa78b9e.png"},
  {"title":"Lexa","price":"750","imageUrl":"https://cdn.shopier.app/pictures_mid/devilmaycry5_ae39a2708d9a0aff7a63ba197d9ccccf.png"},
  {"title":"Belle","price":"1.000","imageUrl":"https://cdn.shopier.app/pictures_mid/devilmaycry5_1c85b2733b87a625ba1055bb1b92f51e.png"},
  {"title":"Daa","price":"500","imageUrl":"https://cdn.shopier.app/pictures_mid/devilmaycry5_37a9677d8a9b59b49ac05fd789a56793.png"},
  {"title":"Otsu","price":"750","imageUrl":"https://cdn.shopier.app/pictures_mid/devilmaycry5_0b07bd3e416c4c5e048251a458f72bb9.png"},
  {"title":"Honoka","price":"750","imageUrl":"https://cdn.shopier.app/pictures_mid/devilmaycry5_3292a565cb698eefe4b6118714818b97.png"},
  {"title":"Helsie","price":"750","imageUrl":"https://cdn.shopier.app/pictures_mid/devilmaycry5_a2abf28a41d2a0a1be93e26cb69c4761.png"},
  {"title":"Miya","price":"750","imageUrl":"https://cdn.shopier.app/pictures_mid/devilmaycry5_78d895b5f8a703e9a543b97d6355c3ca.png"},
  {"title":"Billie Eilish","price":"750","imageUrl":"https://cdn.shopier.app/pictures_mid/devilmaycry5_2575cce84c7e164ae92875ea7625726c.png"},
  {"title":"Natsuki","price":"750","imageUrl":"https://cdn.shopier.app/pictures_mid/devilmaycry5_cdb9397b49230a9165baf5a66ce6e0b1.png"},
  {"title":"2BB","price":"750","imageUrl":"https://cdn.shopier.app/pictures_mid/devilmaycry5_4555bb66f3ade1bb741ec219995fd928.png"},
  {"title":"Onesis","price":"500","imageUrl":"https://cdn.shopier.app/pictures_mid/devilmaycry5_9dce1289b94d68c9a7d598a4e2607e0f.png"},
  {"title":"Harley Quinn","price":"750","imageUrl":"https://cdn.shopier.app/pictures_mid/devilmaycry5_71832f88488794f29cc587455ec39ffa.png"},
  {"title":"Highwire","price":"750","imageUrl":"https://cdn.shopier.app/pictures_mid/devilmaycry5_4c933d7ee546d137b05bfbb92f7bd823.png"},
  {"title":"Fortnite","price":"750","imageUrl":"https://cdn.shopier.app/pictures_mid/devilmaycry5_96bd9fd2f24f6174d17f04e153d55b2a.png"},
  {"title":"Kadıköy Boğası","price":"500","imageUrl":"https://cdn.shopier.app/pictures_mid/devilmaycry5_ec0afd79ee2d8b6533f5ea59c9efdbdf.png"},
  {"title":"Sedat Peker","price":"350","imageUrl":"https://cdn.shopier.app/pictures_mid/devilmaycry5_7ed3aa28227fcf1073ba55581140f9b6.png"},
  {"title":"Rıza Baba","price":"350","imageUrl":"https://cdn.shopier.app/pictures_mid/devilmaycry5_72b308f80a02aa55c3599ce13287c4b9.png"},
  {"title":"Maraz Ali","price":"350","imageUrl":"https://cdn.shopier.app/pictures_mid/devilmaycry5_17c6d10b757dbe892e5a22b431872fa1.png"},
  {"title":"Müslüm Gürses","price":"350","imageUrl":"https://cdn.shopier.app/pictures_mid/devilmaycry5_1728e769d7b143f6977ae48c97c9cbbe.png"},
  {"title":"İbrahim Tatlıses","price":"350","imageUrl":"https://cdn.shopier.app/pictures_mid/devilmaycry5_ea54c56b73ff00ef29b1f8bb4bd397c0.png"},
  {"title":"Hüsnü Komiser","price":"350","imageUrl":"https://cdn.shopier.app/pictures_mid/devilmaycry5_704b1f9aa036b9b42faef871c1c01465.png"},
  {"title":"Hızır Çakırbeyli","price":"350","imageUrl":"https://cdn.shopier.app/pictures_mid/devilmaycry5_e66d1771051ac989e00d3103ead5b346.png"},
  {"title":"Ezel","price":"350","imageUrl":"https://cdn.shopier.app/pictures_mid/devilmaycry5_b655972e2a95b04a909c9c29f4746efa.png"},
  {"title":"Cio","price":"350","imageUrl":"https://cdn.shopier.app/pictures_mid/devilmaycry5_6ef2dd597fdf223bd5e77efbe901b2c4.png"},
  {"title":"Cihat Sarsılmaz","price":"350","imageUrl":"https://cdn.shopier.app/pictures_mid/devilmaycry5_b6db41ac9f21ffe83e32e89d356c57ad.png"},
  {"title":"Çakal","price":"350","imageUrl":"https://cdn.shopier.app/pictures_mid/devilmaycry5_ba9e9673b437cfc6b50d69176ff4093f.png"},
  {"title":"Behzat Ç","price":"350","imageUrl":"https://cdn.shopier.app/pictures_mid/devilmaycry5_15717a5275f1076155d04be40c49c3c8.png"},
  {"title":"Azer Bülbül","price":"350","imageUrl":"https://cdn.shopier.app/pictures_mid/devilmaycry5_17317d02faaac0cad64a186008abeb17.png"},
  {"title":"Melissa","price":"750","imageUrl":"https://cdn.shopier.app/pictures_mid/devilmaycry5_5a1c94b6374f9fdd6f7dfe40f540ee40.png"},
  {"title":"Meracle","price":"750","imageUrl":"https://cdn.shopier.app/pictures_mid/devilmaycry5_1d23877909b431d925613489804a0e5c.png"},

  {"title":"Venom","price":"750","imageUrl":"https://cdn.shopier.app/pictures_mid/devilmaycry5_5a71e940d31072d36345418645a5a9a2.png"},
  {"title":"Eren","price":"750","imageUrl":"https://cdn.shopier.app/pictures_mid/devilmaycry5_fa900ba72d35dd84ee04ecf8664dae1c.png"},
  {"title":"Ronaldo","price":"350","imageUrl":"https://cdn.shopier.app/pictures_mid/devilmaycry5_a62ab31c65249883cf5a9b5598122488.png"},
  {"title":"Messi","price":"350","imageUrl":"https://cdn.shopier.app/pictures_mid/devilmaycry5_efa2d30af4e1bf1eb0536b05b597e08e.png"},
  {"title":"İcardi","price":"500","imageUrl":"https://cdn.shopier.app/pictures_mid/devilmaycry5_33135f1c3c737186903ad346b009392f.png"}
];



document.addEventListener('DOMContentLoaded', () => {

// Intro Animation Logic
window.addEventListener('load', () => {
    // Video is 5 seconds, lift curtain 1 second before end (at 4 seconds)
    setTimeout(() => {
        const loader = document.getElementById('loader');
        if (loader) {
            loader.classList.add('loaded');
        }
    }, 4000); // 4 seconds
});
    const grid = document.getElementById('productGrid');
    
    
    products.forEach((product, index) => {
        const card = document.createElement('div');
        card.className = 'product-card';
        // Stagger animation: each card appears 50ms after the previous one
        card.style.animationDelay = `${index * 50}ms`;
        
        // Ensure price has 'TL' suffix
        const priceDisplay = product.price.includes('TL') ? product.price : `${product.price} TL`;

        card.innerHTML = `
            <div class="product-image">
                <img src="${product.imageUrl}" alt="${product.title}" loading="lazy">
            </div>
            <div class="product-details">
                <span class="badge">Dijital ürün</span>
                <h2 class="product-title">${product.title}</h2>
                <!-- Price removed as requested -->
            </div>
        `;
        
        // Basic interaction
        card.addEventListener('click', (e) => {
            e.preventDefault();
            console.log(`Clicked on ${product.title}`);
        });

        grid.appendChild(card);
    });

    // Follow button logic removed as it's now a direct link
});
