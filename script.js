
const products = [
  {"title":"UNBAN","price":"300","imageUrl":"https://cdn.shopier.app/pictures_mid/devilmaycry5_dea1b571b234e3035ac0791b745e8620.png", "url": "https://www.shopier.com/devilmaycry5/39051955"},
  {"title":"OYUN İÇİ REKLAM","price":"3.000","imageUrl":"https://cdn.shopier.app/pictures_mid/devilmaycry5_09ebb3bc5c91d6801d2ff112ac0728cb.png", "url": "https://www.shopier.com/devilmaycry5/39052627"},
  {"title":"DİSCORD REKLAM","price":"1.500","imageUrl":"https://cdn.shopier.app/pictures_mid/devilmaycry5_410ec51a98a0220d8f12c570626f6bff.png", "url": "https://www.shopier.com/devilmaycry5/39052618"},
  {"title":"UNMUTE","price":"200","imageUrl":"https://cdn.shopier.app/pictures_mid/devilmaycry5_3862af14daa0cc1fd5cd7a7640609667.png", "url": "https://www.shopier.com/devilmaycry5/39051966"},
  {"title":"KİLL FEED","price":"200","imageUrl":"https://cdn.shopier.app/pictures_mid/devilmaycry5_959abef0227e6e16b34d5474190199da.png", "url": "https://www.shopier.com/devilmaycry5/42675837"},
  {"title":"BLACKLİST UNBAN","price":"999","imageUrl":"https://cdn.shopier.app/pictures_mid/devilmaycry5_c28bd3016c4f7419caef607faac72232.png", "url": "https://www.shopier.com/devilmaycry5/39052022"},
  {"title":"NORMAL PED","price":"350","imageUrl":"https://cdn.shopier.app/pictures_mid/devilmaycry5_ab3fcf5cc5df507f4b4d10e4f76c849c.png", "url": "https://www.shopier.com/devilmaycry5/39051978"},
  {"title":"KİLL MESAJ","price":"300","imageUrl":"https://cdn.shopier.app/pictures_mid/devilmaycry5_4568c3b072dce5ff003ff5a1416baf7e.png", "url": "https://www.shopier.com/devilmaycry5/39051986"},
  {"title":"EFFECT MENU","price":"600","imageUrl":"https://cdn.shopier.app/pictures_mid/devilmaycry5_bd52a3e51769c9593ddb36e402dbc95a.png", "url": "https://www.shopier.com/devilmaycry5/39052007"},
  {"title":"BMW İ8","price":"1.500","imageUrl":"https://cdn.shopier.app/pictures_mid/devilmaycry5_034030a96420e626fbc1addbdffa2f1c.png", "url": "https://www.shopier.com/devilmaycry5/39051916"},
  {"title":"GunRp Lambo","price":"1.000","imageUrl":"https://cdn.shopier.app/pictures_mid/devilmaycry5_1273745a5b0f426618eea404f199b1c1.png", "url": "https://www.shopier.com/devilmaycry5/42702471"},
  {"title":"Skyline","price":"1.000","imageUrl":"https://cdn.shopier.app/pictures_mid/devilmaycry5_24cb28ff348dc8a1674c5cd94d502c90.png", "url": "https://www.shopier.com/devilmaycry5/39051867"},
  {"title":"BMW M4","price":"700","imageUrl":"https://cdn.shopier.app/pictures_mid/devilmaycry5_afa9741545fdd3950b42ba42a3127ae4.png", "url": "https://www.shopier.com/devilmaycry5/39758681"},
  {"title":"SUPRA","price":"500","imageUrl":"https://cdn.shopier.app/pictures_mid/devilmaycry5_9190317cc91ecb2a06a4037a9ece370f.png", "url": "https://www.shopier.com/devilmaycry5/39051752"},
  {"title":"animekizi","price":"3.500","imageUrl":"https://cdn.shopier.app/pictures_mid/devilmaycry5_1c21a664279e0a1a1ab12f358fada3de.png", "url": "https://www.shopier.com/devilmaycry5/42897741"},
  {"title":"Gawr Gura","price":"3.500","imageUrl":"https://cdn.shopier.app/pictures_mid/devilmaycry5_7922b34c97745b3bee8bfe81633992f1.png", "url": "https://www.shopier.com/devilmaycry5/42897680"},
  {"title":"Ganyu","price":"3.500","imageUrl":"https://cdn.shopier.app/pictures_mid/devilmaycry5_52d922669104f9c197f4bc74545ef009.png", "url": "https://www.shopier.com/devilmaycry5/42897709"},
  {"title":"Underling","price":"2.500","imageUrl":"https://cdn.shopier.app/pictures_mid/devilmaycry5_cc510953c16def54fc7bde735b4135c7.png", "url": "https://www.shopier.com/devilmaycry5/42897782"},
  {"title":"Captain","price":"2.500","imageUrl":"https://cdn.shopier.app/pictures_mid/devilmaycry5_609f599308776fe5141455a025a3be59.png", "url": "https://www.shopier.com/devilmaycry5/42897828"},
  {"title":"Ethel","price":"2.000","imageUrl":"https://cdn.shopier.app/pictures_mid/devilmaycry5_909dc9b94e7698a2fd27da937fcd8b62.png", "url": "https://www.shopier.com/devilmaycry5/42897757"},
  {"title":"Vendetta","price":"1.500","imageUrl":"https://cdn.shopier.app/pictures_mid/devilmaycry5_900d09601736ae509377b6fffe8d5296.png", "url": "https://www.shopier.com/devilmaycry5/39691148"},
  {"title":"Mona","price":"1.500","imageUrl":"https://cdn.shopier.app/pictures_mid/devilmaycry5_762028d45b6a3c26f0911383fe1e0b47.png", "url": "https://www.shopier.com/devilmaycry5/39407259"},
  {"title":"Arce","price":"750","imageUrl":"https://cdn.shopier.app/pictures_mid/devilmaycry5_f7c6040a20a2c066eaddb6cc7eb7da37.png", "url": "https://www.shopier.com/devilmaycry5/39407236"},
  {"title":"SPİDERMAN","price":"1.500","imageUrl":"https://cdn.shopier.app/pictures_mid/devilmaycry5_0c3cace5025ec03a7a5f0e413601930c.png", "url": "https://www.shopier.com/devilmaycry5/39052116"},
  {"title":"Ninja","price":"1.500","imageUrl":"https://cdn.shopier.app/pictures_mid/devilmaycry5_77cdbc50b806ff684ad3b879ed77f0cf.png", "url": "https://www.shopier.com/devilmaycry5/39052421"},
  {"title":"Fischer","price":"1.500","imageUrl":"https://cdn.shopier.app/pictures_mid/devilmaycry5_c64b6da93f55204feb59d6fad175b8b8.png", "url": "https://www.shopier.com/devilmaycry5/39052397"},
  {"title":"Yoimiya","price":"1.500","imageUrl":"https://cdn.shopier.app/pictures_mid/devilmaycry5_ef4edfa8d4c917e0a83bb13abcc39579.png", "url": "https://www.shopier.com/devilmaycry5/39052375"},
  {"title":"Bunny Girl","price":"1.500","imageUrl":"https://cdn.shopier.app/pictures_mid/devilmaycry5_34b452dfe579c383f619d178a28ba9fd.png", "url": "https://www.shopier.com/devilmaycry5/39052171"},
  {"title":"Elise","price":"1.500","imageUrl":"https://cdn.shopier.app/pictures_mid/devilmaycry5_80aa8220e03c8455abd7c73b86c4db58.png", "url": "https://www.shopier.com/devilmaycry5/39052161"},
  {"title":"Jinx","price":"500","imageUrl":"https://cdn.shopier.app/pictures_mid/devilmaycry5_72aa73ca26f93b5b34ffd2c68e12b319.png", "url": "https://www.shopier.com/devilmaycry5/39052385"},
  {"title":"Maid","price":"1.500","imageUrl":"https://cdn.shopier.app/pictures_mid/devilmaycry5_3881c4e76203fef6313b35c469c75777.png", "url": "https://www.shopier.com/devilmaycry5/39052410"},
  {"title":"Yon","price":"1.000","imageUrl":"https://cdn.shopier.app/pictures_mid/devilmaycry5_d0141f053882921305757831ba9c0aef.png", "url": "https://www.shopier.com/devilmaycry5/39052242"},
  {"title":"Spiderwomen","price":"1.000","imageUrl":"https://cdn.shopier.app/pictures_mid/devilmaycry5_734f0055daf6926aa5b9fce3afd5ed6f.png", "url": "https://www.shopier.com/devilmaycry5/39052092"},
  {"title":"2077 Female","price":"1.000","imageUrl":"https://cdn.shopier.app/pictures_mid/devilmaycry5_017da9c39a8c6c5dda8c11e6bc09dd9e.png", "url": "https://www.shopier.com/devilmaycry5/39052099"},
  {"title":"Maychelle","price":"1.250","imageUrl":"https://cdn.shopier.app/pictures_mid/devilmaycry5_5485756ce09605e7bea47b3616e01521.png", "url": "https://www.shopier.com/devilmaycry5/39691145"},
  {"title":"Sally","price":"800","imageUrl":"https://cdn.shopier.app/pictures_mid/devilmaycry5_97e1b5df44f739fff7fa5fd997feb112.png", "url": "https://www.shopier.com/devilmaycry5/39052119"},
  {"title":"Tifa","price":"750","imageUrl":"https://cdn.shopier.app/pictures_mid/devilmaycry5_fdeb1ca9b6077114d0332ac0eaa78b9e.png", "url": "https://www.shopier.com/devilmaycry5/39052338"},
  {"title":"Lexa","price":"750","imageUrl":"https://cdn.shopier.app/pictures_mid/devilmaycry5_ae39a2708d9a0aff7a63ba197d9ccccf.png", "url": "https://www.shopier.com/devilmaycry5/39052296"},
  {"title":"Belle","price":"1.000","imageUrl":"https://cdn.shopier.app/pictures_mid/devilmaycry5_1c85b2733b87a625ba1055bb1b92f51e.png", "url": "https://www.shopier.com/devilmaycry5/39052251"},
  {"title":"Daa","price":"500","imageUrl":"https://cdn.shopier.app/pictures_mid/devilmaycry5_37a9677d8a9b59b49ac05fd789a56793.png", "url": "https://www.shopier.com/devilmaycry5/39052312"},
  {"title":"Otsu","price":"750","imageUrl":"https://cdn.shopier.app/pictures_mid/devilmaycry5_0b07bd3e416c4c5e048251a458f72bb9.png", "url": "https://www.shopier.com/devilmaycry5/39407220"},
  {"title":"Honoka","price":"750","imageUrl":"https://cdn.shopier.app/pictures_mid/devilmaycry5_3292a565cb698eefe4b6118714818b97.png", "url": "https://www.shopier.com/devilmaycry5/39407226"},
  {"title":"Helsie","price":"750","imageUrl":"https://cdn.shopier.app/pictures_mid/devilmaycry5_a2abf28a41d2a0a1be93e26cb69c4761.png", "url": "https://www.shopier.com/devilmaycry5/39052197"},
  {"title":"Miya","price":"750","imageUrl":"https://cdn.shopier.app/pictures_mid/devilmaycry5_78d895b5f8a703e9a543b97d6355c3ca.png", "url": "https://www.shopier.com/devilmaycry5/39052351"},
  {"title":"Billie Eilish","price":"750","imageUrl":"https://cdn.shopier.app/pictures_mid/devilmaycry5_2575cce84c7e164ae92875ea7625726c.png", "url": "https://www.shopier.com/devilmaycry5/39052428"},
  {"title":"Natsuki","price":"750","imageUrl":"https://cdn.shopier.app/pictures_mid/devilmaycry5_cdb9397b49230a9165baf5a66ce6e0b1.png", "url": "https://www.shopier.com/devilmaycry5/39052224"},
  {"title":"2BB","price":"750","imageUrl":"https://cdn.shopier.app/pictures_mid/devilmaycry5_4555bb66f3ade1bb741ec219995fd928.png", "url": "https://www.shopier.com/devilmaycry5/39052034"},
  {"title":"Onesis","price":"500","imageUrl":"https://cdn.shopier.app/pictures_mid/devilmaycry5_9dce1289b94d68c9a7d598a4e2607e0f.png", "url": "https://www.shopier.com/devilmaycry5/39052061"},
  {"title":"Harley Quinn","price":"750","imageUrl":"https://cdn.shopier.app/pictures_mid/devilmaycry5_71832f88488794f29cc587455ec39ffa.png", "url": "https://www.shopier.com/devilmaycry5/39052076"},
  {"title":"Highwire","price":"750","imageUrl":"https://cdn.shopier.app/pictures_mid/devilmaycry5_4c933d7ee546d137b05bfbb92f7bd823.png", "url": "https://www.shopier.com/devilmaycry5/39052046"},
  {"title":"Fortnite","price":"750","imageUrl":"https://cdn.shopier.app/pictures_mid/devilmaycry5_96bd9fd2f24f6174d17f04e153d55b2a.png", "url": "https://www.shopier.com/devilmaycry5/39052125"},
  {"title":"Kadıköy Boğası","price":"500","imageUrl":"https://cdn.shopier.app/pictures_mid/devilmaycry5_ec0afd79ee2d8b6533f5ea59c9efdbdf.png", "url": "https://www.shopier.com/devilmaycry5/39052597"},
  {"title":"Sedat Peker","price":"350","imageUrl":"https://cdn.shopier.app/pictures_mid/devilmaycry5_7ed3aa28227fcf1073ba55581140f9b6.png", "url": "https://www.shopier.com/devilmaycry5/39052587"},
  {"title":"Rıza Baba","price":"350","imageUrl":"https://cdn.shopier.app/pictures_mid/devilmaycry5_72b308f80a02aa55c3599ce13287c4b9.png", "url": "https://www.shopier.com/devilmaycry5/39052576"},
  {"title":"Maraz Ali","price":"350","imageUrl":"https://cdn.shopier.app/pictures_mid/devilmaycry5_17c6d10b757dbe892e5a22b431872fa1.png", "url": "https://www.shopier.com/devilmaycry5/39052570"},
  {"title":"Müslüm Gürses","price":"350","imageUrl":"https://cdn.shopier.app/pictures_mid/devilmaycry5_1728e769d7b143f6977ae48c97c9cbbe.png", "url": "https://www.shopier.com/devilmaycry5/39052551"},
  {"title":"İbrahim Tatlıses","price":"350","imageUrl":"https://cdn.shopier.app/pictures_mid/devilmaycry5_ea54c56b73ff00ef29b1f8bb4bd397c0.png", "url": "https://www.shopier.com/devilmaycry5/39052544"},
  {"title":"Hüsnü Komiser","price":"350","imageUrl":"https://cdn.shopier.app/pictures_mid/devilmaycry5_704b1f9aa036b9b42faef871c1c01465.png", "url": "https://www.shopier.com/devilmaycry5/39052533"},
  {"title":"Hızır Çakırbeyli","price":"350","imageUrl":"https://cdn.shopier.app/pictures_mid/devilmaycry5_e66d1771051ac989e00d3103ead5b346.png", "url": "https://www.shopier.com/devilmaycry5/39052521"},
  {"title":"Ezel","price":"350","imageUrl":"https://cdn.shopier.app/pictures_mid/devilmaycry5_b655972e2a95b04a909c9c29f4746efa.png", "url": "https://www.shopier.com/devilmaycry5/39052500"},
  {"title":"Cio","price":"350","imageUrl":"https://cdn.shopier.app/pictures_mid/devilmaycry5_6ef2dd597fdf223bd5e77efbe901b2c4.png", "url": "https://www.shopier.com/devilmaycry5/39052479"},
  {"title":"Cihat Sarsılmaz","price":"350","imageUrl":"https://cdn.shopier.app/pictures_mid/devilmaycry5_b6db41ac9f21ffe83e32e89d356c57ad.png", "url": "https://www.shopier.com/devilmaycry5/39052464"},
  {"title":"Çakal","price":"350","imageUrl":"https://cdn.shopier.app/pictures_mid/devilmaycry5_ba9e9673b437cfc6b50d69176ff4093f.png", "url": "https://www.shopier.com/devilmaycry5/39052456"},
  {"title":"Behzat Ç","price":"350","imageUrl":"https://cdn.shopier.app/pictures_mid/devilmaycry5_15717a5275f1076155d04be40c49c3c8.png", "url": "https://www.shopier.com/devilmaycry5/39052450"},
  {"title":"Azer Bülbül","price":"350","imageUrl":"https://cdn.shopier.app/pictures_mid/devilmaycry5_17317d02faaac0cad64a186008abeb17.png", "url": "https://www.shopier.com/devilmaycry5/39052440"},
  {"title":"Melissa","price":"750","imageUrl":"https://cdn.shopier.app/pictures_mid/devilmaycry5_5a1c94b6374f9fdd6f7dfe40f540ee40.png", "url": "https://www.shopier.com/devilmaycry5/39691147"},
  {"title":"Meracle","price":"750","imageUrl":"https://cdn.shopier.app/pictures_mid/devilmaycry5_1d23877909b431d925613489804a0e5c.png", "url": "https://www.shopier.com/devilmaycry5/39691143"},
  {"title":"Venom","price":"750","imageUrl":"https://cdn.shopier.app/pictures_mid/devilmaycry5_5a71e940d31072d36345418645a5a9a2.png", "url": "https://www.shopier.com/devilmaycry5/39052363"},
  {"title":"Eren","price":"750","imageUrl":"https://cdn.shopier.app/pictures_mid/devilmaycry5_fa900ba72d35dd84ee04ecf8664dae1c.png", "url": "https://www.shopier.com/devilmaycry5/39052323"},
  {"title":"Ronaldo","price":"350","imageUrl":"https://cdn.shopier.app/pictures_mid/devilmaycry5_a62ab31c65249883cf5a9b5598122488.png", "url": "https://www.shopier.com/devilmaycry5/39052282"},
  {"title":"Messi","price":"350","imageUrl":"https://cdn.shopier.app/pictures_mid/devilmaycry5_efa2d30af4e1bf1eb0536b05b597e08e.png", "url": "https://www.shopier.com/devilmaycry5/39052268"},
  {"title":"İcardi","price":"500","imageUrl":"https://cdn.shopier.app/pictures_mid/devilmaycry5_33135f1c3c737186903ad346b009392f.png", "url": "https://www.shopier.com/devilmaycry5/39052139"}
];



document.addEventListener('DOMContentLoaded', () => {


window.addEventListener('load', () => {
    
    setTimeout(() => {
        const loader = document.getElementById('loader');
        if (loader) {
            loader.classList.add('loaded');
        }
    }, 4000); 
});
    const grid = document.getElementById('productGrid');
    
    
    products.forEach((product, index) => {
        const card = document.createElement('div');
        card.className = 'product-card';
        
        card.style.animationDelay = `${index * 50}ms`;
        
        
        const priceDisplay = product.price.includes('TL') ? product.price : `${product.price} TL`;

        card.innerHTML = `
            <div class="product-image">
                <img src="${product.imageUrl}" alt="${product.title}" loading="lazy">
            </div>
            <div class="product-details">
                <span class="badge">Dijital ürün</span>
                <h2 class="product-title">${product.title}</h2>
                <a href="${product.url}" target="_blank" class="btn-buy">SATIN AL</a>
            </div>
        `;
        
        
        card.addEventListener('click', (e) => {
            // If clicking the button, let the link work
            if (e.target.classList.contains('btn-buy')) return;
            
            // Otherwise, can maybe do something else or just prevent default if we want the card to be static
             e.preventDefault();
             console.log(`Clicked on ${product.title}`);
        });

        grid.appendChild(card);
    });

    
});
