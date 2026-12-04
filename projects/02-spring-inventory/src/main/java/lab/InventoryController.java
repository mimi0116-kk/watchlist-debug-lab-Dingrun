package lab;
import java.util.Map;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
@RestController
public class InventoryController {
  private final InventoryService service;
  public InventoryController(InventoryService service) { this.service = service; }
  public record Reservation(Integer quantity) {}
  @GetMapping("/inventory/{sku}")
  public ResponseEntity<?> get(@PathVariable String sku) {
    Integer count = service.quantity(sku);
    if (count == null) return ResponseEntity.status(404).body(Map.of("error", "SKU_NOT_FOUND"));
    return ResponseEntity.ok(Map.of("sku", sku, "quantity", count));
  }
  @PostMapping("/inventory/{sku}/reservations")
  public ResponseEntity<?> reserve(@PathVariable String sku, @RequestBody Reservation body) {
    String result = service.reserve(sku, body == null ? null : body.quantity());
    if (result.equals("missing")) return ResponseEntity.status(404).body(Map.of("error", "SKU_NOT_FOUND"));
    if (result.equals("invalid")) return ResponseEntity.badRequest().body(Map.of("error", "INVALID_QUANTITY"));
    return ResponseEntity.status(201).body(Map.of("sku", sku, "quantity", service.quantity(sku)));
  }
}
