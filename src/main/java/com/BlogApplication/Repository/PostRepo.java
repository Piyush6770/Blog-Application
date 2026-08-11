package com.BlogApplication.Repository;

import com.BlogApplication.Model.Post;
import org.springframework.data.jpa.repository.JpaRepository;

public interface PostRepo extends JpaRepository<Post, Long> {
}