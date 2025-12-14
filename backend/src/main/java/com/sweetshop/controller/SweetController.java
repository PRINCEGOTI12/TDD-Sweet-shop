package com.sweetshop.controller;

import com.sweetshop.model.Sweet;
import com.sweetshop.repository.SweetRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;
import java.util.Map;

@RestController
@RequestMapping("/api/sweets")
public class SweetController {
    private final SweetRepository sweetRepository;

    public SweetController(SweetRepository sweetRepository) {
        this.sweetRepository = sweetRepository;
    }

    @PostMapping
    public ResponseEntity<?> addSweet(@RequestBody Sweet sweet) {
        Sweet saved = sweetRepository.save(sweet);
        return ResponseEntity.ok(saved);
    }

    @GetMapping
    public List<Sweet> listAll() {
        return sweetRepository.findAll();
    }

    @GetMapping("/search")
    public List<Sweet> search(@RequestParam(required = false) String name,
                              @RequestParam(required = false) String category) {
        if (name != null && !name.isEmpty()) return sweetRepository.findByNameContainingIgnoreCase(name);
        if (category != null && !category.isEmpty()) return sweetRepository.findByCategoryIgnoreCase(category);
        return sweetRepository.findAll();
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> update(@PathVariable String id, @RequestBody Sweet in) {
        Optional<Sweet> existing = sweetRepository.findById(id);
        if (existing.isEmpty()) return ResponseEntity.notFound().build();
        Sweet s = existing.get();
        s.setName(in.getName());
        s.setCategory(in.getCategory());
        s.setPrice(in.getPrice());
        s.setQuantity(in.getQuantity());
        sweetRepository.save(s);
        return ResponseEntity.ok(s);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> delete(@PathVariable String id) {
        if (!sweetRepository.existsById(id)) return ResponseEntity.notFound().build();
        sweetRepository.deleteById(id);
        return ResponseEntity.ok(Map.of("deleted", true));
    }

    @PostMapping("/{id}/purchase")
    public ResponseEntity<?> purchase(@PathVariable String id, @RequestParam(defaultValue = "1") int qty) {
        Optional<Sweet> existing = sweetRepository.findById(id);
        if (existing.isEmpty()) return ResponseEntity.notFound().build();
        Sweet s = existing.get();
        if (s.getQuantity() < qty) return ResponseEntity.badRequest().body(Map.of("error", "Insufficient stock"));
        s.setQuantity(s.getQuantity() - qty);
        sweetRepository.save(s);
        return ResponseEntity.ok(s);
    }

    @PostMapping("/{id}/restock")
    public ResponseEntity<?> restock(@PathVariable String id, @RequestParam(defaultValue = "1") int qty) {
        Optional<Sweet> existing = sweetRepository.findById(id);
        if (existing.isEmpty()) return ResponseEntity.notFound().build();
        Sweet s = existing.get();
        s.setQuantity(s.getQuantity() + qty);
        sweetRepository.save(s);
        return ResponseEntity.ok(s);
    }
}
