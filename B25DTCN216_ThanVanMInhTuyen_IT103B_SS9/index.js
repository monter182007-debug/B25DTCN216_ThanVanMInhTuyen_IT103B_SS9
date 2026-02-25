const names = ["iPhone 15", "Samsung S24", "Nokia 1280", "MacBook Pro"];
let prices = [1000, 800, 50, 2000];
const stocks = [10, 0, 50, 5];

// Chức năng 1: Lọc sản phẩm cao cấp (>500)
const expensiveProducts = () => {
  let filteredProducts = names
    .map((currentName, index) => {
      let currentPrice = prices[index];
      return [currentName, currentPrice]; // Trả về khay: ["iPhone 15", 1000]
    })
    .filter((khayNho) => {
      let giaSanPham = khayNho[1]; // Giá nằm ở ô số 1
      return giaSanPham > 500;
    });

  if (filteredProducts.length === 0) {
    alert("Không có sản phẩm nào giá trên 500$.");
  } else {
    let resultString = "--- CHỨC NĂNG 1: SẢN PHẨM GIÁ > 500$ ---\n";
    filteredProducts.forEach((khayNho) => {
      resultString += `- ${khayNho[0]}: ${khayNho[1]}$\n`;
    });
    alert(resultString);
  }
};

// Chức năng 2: Kiểm định trạng thái dữ liệu (Đã gom chung vào 1 alert)
const checkStatus = () => {
  let hasOutOfStock = stocks.some((stockAccount) => {
    return stockAccount === 0;
  });

  let allAbove100 = prices.every((price) => {
    return price > 100;
  });

  let message = `--- CHỨC NĂNG 2: KIỂM TRA TRẠNG THÁI ---\n`;
  message += `1. Có sản phẩm hết hàng: ${hasOutOfStock ? "Có" : "Không"}\n`;
  message += `2. Tất cả sản phẩm đều có giá > 100$: ${allAbove100 ? "Đúng" : "Sai"}`;

  alert(message);
};

// Chức năng 3: Phân tích giá trị vốn hóa
const calculateTotalValue = () => {
  let totalValue = prices.reduce((sum, price, index) => {
    let stockAmount = stocks[index]; // Đổi tên biến cho sát nghĩa (Amount = Số lượng)
    let productValue = stockAmount * price;
    return sum + productValue;
  }, 0);

  alert(
    `--- CHỨC NĂNG 3: TỔNG VỐN HÓA ---\nTổng giá trị tài sản hiện có trong kho: ${totalValue}$`,
  );
};

// Chức năng 4: Triển khai chiến dịch chiết khấu
const applyDiscount = () => {
  let newPricesArray = prices.map((oldPrice) => {
    let newPrice = oldPrice * 0.9;
    return newPrice;
  });
  prices = newPricesArray;

  alert(`--- CHỨC NĂNG 4 ---\nĐã cập nhật giảm giá 10% cho toàn bộ sản phẩm!`);
};

// Chức năng 5: Truy vấn sản phẩm theo từ khóa
const searchProduct = () => {
  let keyProduct = prompt("Nhập từ khóa sản phẩm cần tìm:");
  let keyProductLower = keyProduct.toLowerCase();

  let resultString = "--- KẾT QUẢ TÌM KIẾM ---\n";
  let count = 0;

  names.forEach((currentName, index) => {
    let currentNameLower = currentName.toLowerCase();

    if (currentNameLower.includes(keyProductLower)) {
      let currentPrice = prices[index];
      let currentStock = stocks[index];
      resultString += `+ ${currentName} | Giá: ${currentPrice}$ | Kho: ${currentStock}\n`;
      count++;
    }
  });

  if (count === 0) {
    alert(`Không tìm thấy sản phẩm nào chứa từ khóa "${keyProduct}"`);
  } else {
    alert(resultString);
  }
};

// Chức năng 6: Báo cáo tình trạng tồn kho
const checkInventoryStatus = () => {
  let resultString = "--- BÁO CÁO TỒN KHO ---\n";

  stocks.forEach((currentStock, index) => {
    let productName = names[index];
    if (currentStock > 0) {
      resultString += `+ ${productName}: Còn hàng (${currentStock})\n`;
    } else {
      resultString += `+ ${productName}: HẾT HÀNG\n`;
    }
  });

  alert(resultString);
};

let choice;
do {
  choice = +prompt(`
    ---- HỆ THỐNG QUẢN LÝ KHO HÀNG ----
    1. Lọc sản phẩm cao cấp (>500)
    2. Kiểm định trạng thái dữ liệu (Hết hàng/Giá sàn)
    3. Phân tích giá trị vốn hóa (Tổng sản phẩm)
    4. Triển khai chiến dịch chiết khấu (Giảm 10%)        
    5. Truy vấn sản phẩm theo từ khóa
    6. Báo cáo tình trạng tồn kho 
    7. Thoát chương trình
    
    Vui lòng nhập lựa chọn của bạn (1-7):
  `);

  switch (choice) {
    case 1:
      expensiveProducts();
      break;
    case 2:
      checkStatus();
      break;
    case 3:
      calculateTotalValue();
      break;
    case 4:
      applyDiscount();
      break;
    case 5:
      searchProduct();
      break;
    case 6:
      checkInventoryStatus();
      break;
    case 7:
      alert("Đã thoát chương trình. Tạm biệt!");
      break;
    default:
      alert("Lựa chọn không hợp lệ. Vui lòng chọn từ 1 đến 7!");
      break;
  }
} while (choice !== 7);
