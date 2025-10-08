app.controller("ProductController", ["$scope", "$routeParams", "$location",
  function($scope, $routeParams, $location) {

  // 🧺 Product Data (with varieties)
  $scope.products = [
    {
      name: "Laptop",
      category: "Electronics",
      price: 65000,
      image: "assets/images/laptop.png",
      varieties: [
        { type: "Base", price: 65000 },
    { type: "Pro", price: 85000 },
    { type: "Ultra", price: 100000 }
      ]
    },
    {
      name: "T-Shirt",
      category: "Fashion",
      price: 999,
      image: "assets/images/tshirt.png",
      varieties: [
        { color: "Red", size: "M", price: 999 },
        { color: "Blue", size: "L", price: 1099 },
        { color: "Green", size: "S", price: 899 }
      ]
    },
    {
      name: "Mobile",
      category: "Electronics",
      price: 35000,
      image: "assets/images/mobile.png",
      varieties: [
        { storage: "64GB", price: 35000 },
        { storage: "128GB", price: 40000 }
      ]
    },
    {
      name: "Shoes",
      category: "Fashion",
      price: 2499,
      image: "assets/images/shoes.png",
      varieties: [
        { size: 7, price: 2499 },
        { size: 8, price: 2599 },
        { size: 9, price: 2699 }
      ]
    },
    {
      name: "Refrigerator",
      category: "Home Appliance",
      price: 40000,
      image: "assets/images/fridge.png"
      // no varieties
    },
    {
      name: "Mixer",
      category: "Home Appliance",
      price: 3500,
      image: "assets/images/mixer.png"
      // no varieties
    }
  ];

  // 📂 Category List
  $scope.categories = [...new Set($scope.products.map(p => p.category))];

  // 🔍 Custom category filter
  $scope.categoryFilter = function(product) {
    if (!$scope.selectedCategory) return true;
    return product.category === $scope.selectedCategory;
  };

  // 🧭 Open detail page
  $scope.viewDetails = function(product) {
    $location.path("/product/" + encodeURIComponent(product.name));
  };

  // Helper to get variety label for dropdown
  $scope.getVarietyLabel = function(variety) {
    if (!variety) return '';
    if (variety.model) {
      return variety.model + " - ₹" + variety.price;
    } else if (variety.color && variety.size) {
      return variety.color + " / Size: " + variety.size + " - ₹" + variety.price;
    } else if (variety.storage) {
      return variety.storage + " - ₹" + variety.price;
    } else if (variety.size) {
      return "Size: " + variety.size + " - ₹" + variety.price;
    }
    return "Variety - ₹" + variety.price;
  };

  // 📖 Load detail view and set default selected variety
  if ($routeParams.name) {
  const pname = decodeURIComponent($routeParams.name);
  $scope.selectedProduct = $scope.products.find(p => p.name === pname) || null;

  if ($scope.selectedProduct && $scope.selectedProduct.varieties && $scope.selectedProduct.varieties.length > 0) {
    $scope.selectedVarietyIndex = 0;  // track by index
  } else {
    $scope.selectedVarietyIndex = null;
  }
}


  // 🏠 Back to catalog
  $scope.goBack = function() {
    $location.path("/");
  };

}]);
