// Singapore hawker centre favourites, grouped by course.
// datasource[0] = Rice & Noodles, [1] = Snacks & Sides, [2] = Desserts
const datasource = [
  {
    title: 'Rice & Noodles',
    icon: 'noodles',
    colour: '#C0392B',
    data: [
      { key: 'Hainanese Chicken Rice', price: '$4.50', desc: 'Poached chicken, fragrant rice, chilli', image: require('./img/chickenrice.jpg') },
      { key: 'Laksa', price: '$5.00', desc: 'Spicy coconut curry noodle soup', image: require('./img/laksa.jpg') },
      { key: 'Char Kway Teow', price: '$5.00', desc: 'Wok-fried flat rice noodles', image: require('./img/charkwayteow.jpg') },
      { key: 'Nasi Lemak', price: '$4.00', desc: 'Coconut rice with sambal', image: require('./img/nasilemak.jpg') },
    ],
  },
  {
    title: 'Snacks & Sides',
    icon: 'food-drumstick',
    colour: '#D68910',
    data: [
      { key: 'Roti Prata', price: '$1.50', desc: 'Crispy flatbread with curry', image: require('./img/rotiprata.jpg') },
      { key: 'Satay', price: '$0.80 / stick', desc: 'Grilled skewers with peanut sauce', image: require('./img/satay.jpg') },
      { key: 'Chwee Kueh', price: '$2.50', desc: 'Steamed rice cakes with chai poh', image: require('./img/chweekueh.jpg') },
      { key: 'Kaya Toast', price: '$2.00', desc: 'Toast with coconut jam and butter', image: require('./img/kayatoast.jpg') },
    ],
  },
  {
    title: 'Desserts',
    icon: 'ice-cream',
    colour: '#8E44AD',
    data: [
      { key: 'Ice Kachang', price: '$3.00', desc: 'Shaved ice with syrup and red beans', image: require('./img/aiskacang.jpg') },
      { key: 'Bubur Cha Cha', price: '$2.50', desc: 'Sweet potato and yam in coconut milk', image: require('./img/buburchacha.jpg') },
    ],
  },
];

export { datasource };
