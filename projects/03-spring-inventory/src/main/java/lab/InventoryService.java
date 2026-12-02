package lab;
import java.util.HashMap;
import java.util.Map;
import org.springframework.stereotype.Service;
@Service
public class InventoryService {
  private final Map<String, Integer> stock = new HashMap<>(Map.of("BOOK", 5, "PEN", 10));
  public synchronized Integer quantity(String sku) { return stock.get(sku); }
  public synchronized String reserve(String sku, Integer quantity) {
    if (!stock.containsKey(sku)) return "missing";
    if (quantity == null || quantity <= 0) return "invalid";
    stock.put(sku, stock.get(sku) - quantity);
    return "reserved";
  }
}
