package com.sebastian.tablero.controller;

import com.sebastian.tablero.model.Stroke;
import com.sebastian.tablero.service.BoardService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/board")
@CrossOrigin(origins = "*") // permitir conexión desde React
public class BoardController {

    private final BoardService boardService;

    public BoardController(BoardService boardService) {
        this.boardService = boardService;
    }

    @PostMapping("/stroke")
    public void addStroke(@RequestBody Stroke stroke) {
        boardService.addStroke(stroke);
    }

    @GetMapping("/strokes")
    public List<Stroke> getStrokes() {
        return boardService.getStrokes();
    }

    @DeleteMapping("/clear")
    public void clearBoard() {
        boardService.clear();
    }
}
