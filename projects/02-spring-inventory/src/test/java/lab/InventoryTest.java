package lab;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.setup.MockMvcBuilders;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;
class InventoryTest {
  MockMvc mvc;
  @BeforeEach void setup() { mvc = MockMvcBuilders.standaloneSetup(new InventoryController(new InventoryService())).build(); }
  @Test void initialStock() throws Exception {
    mvc.perform(get("/inventory/BOOK")).andExpect(status().isOk()).andExpect(jsonPath("$.quantity").value(5));
  }
  @Test void normalReservation() throws Exception {
    reserve("BOOK", "2").andExpect(status().isCreated()).andExpect(jsonPath("$.quantity").value(3));
    mvc.perform(get("/inventory/PEN")).andExpect(jsonPath("$.quantity").value(10));
  }
  @Test void exactStockIsAllowed() throws Exception {
    reserve("BOOK", "5").andExpect(status().isCreated()).andExpect(jsonPath("$.quantity").value(0));
  }
  @Test void invalidQuantityLeavesStock() throws Exception {
    for (String value : new String[]{"0", "-1", "null"}) reserve("BOOK", value).andExpect(status().isBadRequest()).andExpect(jsonPath("$.error").value("INVALID_QUANTITY"));
    mvc.perform(get("/inventory/BOOK")).andExpect(jsonPath("$.quantity").value(5));
  }
  @Test void missingSku() throws Exception {
    reserve("MISSING", "1").andExpect(status().isNotFound()).andExpect(jsonPath("$.error").value("SKU_NOT_FOUND"));
  }
  @Test void insufficientStockIsConflict() throws Exception {
    reserve("BOOK", "6").andExpect(status().isConflict()).andExpect(jsonPath("$.error").value("INSUFFICIENT_STOCK"));
  }
  @Test void rejectedReservationPreservesStock() throws Exception {
    reserve("BOOK", "6");
    mvc.perform(get("/inventory/BOOK")).andExpect(jsonPath("$.quantity").value(5));
  }
  @Test void laterReservationUsesRemainingStock() throws Exception {
    reserve("BOOK", "4").andExpect(status().isCreated());
    reserve("BOOK", "2").andExpect(status().isConflict());
    mvc.perform(get("/inventory/BOOK")).andExpect(jsonPath("$.quantity").value(1));
  }
  private org.springframework.test.web.servlet.ResultActions reserve(String sku, String quantity) throws Exception {
    return mvc.perform(post("/inventory/" + sku + "/reservations").contentType("application/json").content("{\"quantity\":" + quantity + "}"));
  }
}
