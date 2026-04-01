package com.urban.civic_services.controller;

import com.urban.civic_services.model.ServiceRequest;
import com.urban.civic_services.service.RequestService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "http://localhost:3000")
@RestController
@RequestMapping("/api/requests")
public class ServiceRequestController {

    private final RequestService requestService;

    public ServiceRequestController(RequestService requestService) {
        this.requestService = requestService;
    }

   @PostMapping
   public ServiceRequest createRequest(@jakarta.validation.Valid @RequestBody ServiceRequest request) {
    return requestService.create(request);
}

    @GetMapping
    public List<ServiceRequest> getAll() {
        return requestService.getAll();
    }

    @GetMapping("/{id}")
    public ServiceRequest getOne(@PathVariable Long id) {
        return requestService.getById(id).orElse(null);
    }

    @PutMapping("/{id}/status")
    public ServiceRequest updateStatus(@PathVariable Long id, @RequestParam String status) {
        return requestService.updateStatus(id, status);
    }

   @DeleteMapping("/{id}")
@org.springframework.security.access.prepost.PreAuthorize("hasRole('ADMIN')")
public String deleteRequest(@PathVariable Long id) {
    requestService.delete(id);
    return "Deleted successfully";
}
}