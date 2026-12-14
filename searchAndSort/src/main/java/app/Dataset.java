package app;

import java.util.*;

public class Dataset {

    public static List<Product> createDataset() {

        return new ArrayList<>(List.of(

                new Product("Hoodie", 299),
                new Product("T-shirt", 149),
                new Product("Jacket", 499),
                new Product("Jeans", 299),
                new Product("Cap", 99),
                new Product("Shoes", 599),
                new Product("Socks", 49),
                new Product("Shirt", 249),
                new Product("Belt", 179),
                new Product("Gloves", 129)
        ));
    }

    //------------------------------------------------------------------------------------------------------------------

    public static List<Product> randomDataset() {

        List<Product> products = createDataset();

        Collections.shuffle(products, new Random(42));

        return products;
    }

    //------------------------------------------------------------------------------------------------------------------

    public static List<Product> sortedDataset() {

        List<Product> products = createDataset();

        products.sort(Comparator.comparingInt(Product::getPrice));

        return products;
    }

    //------------------------------------------------------------------------------------------------------------------

    public static List<Product> reversedDataset() {

        List<Product> products = createDataset();

        products.sort(Comparator.comparingInt(Product::getPrice).reversed());

        return products;
    }

    //------------------------------------------------------------------------------------------------------------------

    public static List<Product> largeSortedDataset(int size) {

        List<Product> products = new ArrayList<>();

        for (int i = 0; i < size; i++) {

            products.add(new Product("Product " + i, i + 1));
        }

        return products;
    }
}