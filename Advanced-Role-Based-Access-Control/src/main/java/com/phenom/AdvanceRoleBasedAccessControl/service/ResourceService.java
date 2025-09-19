package com.phenom.AdvanceRoleBasedAccessControl.service;

import com.phenom.AdvanceRoleBasedAccessControl.model.Resource;
import com.phenom.AdvanceRoleBasedAccessControl.repository.ResourceRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class ResourceService {

    @Autowired
    private ResourceRepository resourceRepository;

    // 📄 Get all resources
    public List<Resource> getAllResources() {
        return resourceRepository.findAll();
    }

    // 📄 Get resource by ID
    public Optional<Resource> getResourceById(Long id) {
        return resourceRepository.findById(id);
    }

    // ➕ Create new resource
    public Resource createResource(Resource resource) {
        return resourceRepository.save(resource);
    }

    // ✏️ Update resource
    public Resource updateResource(Long id, Resource updatedResource) {
        return resourceRepository.findById(id).map(resource -> {
            resource.setName(updatedResource.getName());
            resource.setDescription(updatedResource.getDescription());
            return resourceRepository.save(resource);
        }).orElseThrow(() -> new RuntimeException("Resource not found with id: " + id));
    }

    // ❌ Delete resource
    public void deleteResource(Long id) {
        resourceRepository.deleteById(id);
    }
}
