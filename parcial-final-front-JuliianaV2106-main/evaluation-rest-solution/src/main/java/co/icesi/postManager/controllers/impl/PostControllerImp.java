package co.icesi.postManager.controllers.impl;

import java.sql.Timestamp;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import co.icesi.postManager.controllers.interfaces.PostController;
import co.icesi.postManager.dtos.CommentsDto;
import co.icesi.postManager.dtos.CommentsDtoIn;
import co.icesi.postManager.dtos.PostDtoIn;
import co.icesi.postManager.dtos.PostDtoOut;
import co.icesi.postManager.mappers.CommentsMapper;
import co.icesi.postManager.mappers.PostMapper;
import co.icesi.postManager.model.Comments;
import co.icesi.postManager.model.Post;
import co.icesi.postManager.model.User;
import co.icesi.postManager.repositories.UserRepository;
import co.icesi.postManager.services.interfaces.PostService;

@RestController
@RequestMapping("/posts")
public class PostControllerImp implements PostController {

    @Autowired
    private PostService postService;

    @Autowired
    private PostMapper postMapper;

    @Autowired
    private CommentsMapper commentsMapper;

    @Autowired
    private UserRepository userRepository;

    @Override
    @GetMapping
    public ResponseEntity<List<PostDtoOut>> findAllPost() {
        List<Post> posts = postService.getAllPosts();
        List<PostDtoOut> postDtos = posts.stream()
                .map(postMapper::postToPostDto)
                .toList();
        return ResponseEntity.ok(postDtos);
    }

    @Override
    @PostMapping
    public ResponseEntity<?> addPost(@RequestBody PostDtoIn dto, Authentication authentication) {
        try {
            String username = authentication.getName();
            User user = userRepository.findByUsername(username)
                    .orElseThrow(() -> new RuntimeException("User not found"));
            
            Post post = postMapper.postDtoInToPost(dto);
            post.setUser(user);
            post.setCreatedAt(new Timestamp(System.currentTimeMillis()));
            
            Post createdPost = postService.createPost(post);
            PostDtoOut postDtoOut = postMapper.postToPostDto(createdPost);
            
            return ResponseEntity.status(HttpStatus.CREATED).body(postDtoOut);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(e.getMessage());
        }
    }

    @Override
    @PutMapping
    public ResponseEntity<?> updatePost(@RequestBody PostDtoIn dto) {
        try {
            Post post = postMapper.postDtoInToPost(dto);
            Post updatedPost = postService.updatePost(post);
            
            if (updatedPost == null) {
                return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Post not found");
            }
            
            PostDtoOut postDtoOut = postMapper.postToPostDto(updatedPost);
            return ResponseEntity.ok(postDtoOut);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(e.getMessage());
        }
    }

    @Override
    @DeleteMapping("/{id}")
    public ResponseEntity<?> deletePost(@PathVariable long id) {
        try {
            postService.deletePost(id);
            return ResponseEntity.ok().build();
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(e.getMessage());
        }
    }

    @Override
    @GetMapping("/{id}")
    public ResponseEntity<?> findById(@PathVariable long id) {
        try {
            Post post = postService.getPostById(id);
            
            if (post == null) {
                return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Post not found");
            }
            
            PostDtoOut postDtoOut = postMapper.postToPostDto(post);
            return ResponseEntity.ok(postDtoOut);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(e.getMessage());
        }
    }

    @Override
    @PostMapping("/{id}/comments")
    public ResponseEntity<?> addComment(@PathVariable long id, @RequestBody CommentsDtoIn dto, Authentication authentication) {
        try {
            String username = authentication.getName();
            User user = userRepository.findByUsername(username)
                    .orElseThrow(() -> new RuntimeException("User not found"));
            
            Post post = postService.getPostById(id);
            if (post == null) {
                return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Post not found");
            }
            
            Comments comment = commentsMapper.commentsDtoInToComments(dto);
            comment.setUser(user);
            comment.setPost(post);
            
            Comments createdComment = postService.addCommentToPost(post, comment);
            CommentsDto commentDto = commentsMapper.commentsToCommentsDto(createdComment);
            
            return ResponseEntity.status(HttpStatus.CREATED).body(commentDto);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(e.getMessage());
        }
    }

    @Override
    @GetMapping("/{id}/comments")
    public ResponseEntity<?> findCommentsByPostId(@PathVariable long id) {
        try {
            Post post = postService.getPostById(id);
            
            if (post == null) {
                return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Post not found");
            }
            
            List<CommentsDto> commentDtos = post.getComments().stream()
                    .map(commentsMapper::commentsToCommentsDto)
                    .toList();
            
            return ResponseEntity.ok(commentDtos);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(e.getMessage());
        }
    }
}
