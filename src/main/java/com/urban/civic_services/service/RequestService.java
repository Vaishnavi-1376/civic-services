package com.urban.civic_services.service;

import com.urban.civic_services.model.ServiceRequest;
import com.urban.civic_services.repository.ServiceRequestRepository;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

@Service
public class RequestService {
    private final ServiceRequestRepository repository;

    public RequestService(ServiceRequestRepository repository) {
        this.repository = repository;
    }

    // Changed from saveRequest to create to match your Controller
    public ServiceRequest create(ServiceRequest request) {
        return repository.save(request);
    }

    public List<ServiceRequest> getAll() {
        return repository.findAll();
    }

    // Added this because your controller calls getById
    public Optional<ServiceRequest> getById(Long id) {
        return repository.findById(id);
    }

    // Added this because your controller calls updateStatus
    public ServiceRequest updateStatus(Long id, String status) {
        return repository.findById(id).map(request -> {
            request.setStatus(status);
            return repository.save(request);
        }).orElse(null);
    }

    // Added this because your controller calls delete
    public void delete(Long id) {
        repository.deleteById(id);
    }
}