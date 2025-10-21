package com.sebastian.tablero.service;

import com.sebastian.tablero.model.Stroke;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class BoardService {
    private final List<Stroke> strokes = new ArrayList<>();

    public synchronized void addStroke(Stroke stroke) {
        strokes.add(stroke);
    }

    public synchronized List<Stroke> getStrokes() {
        return new ArrayList<>(strokes);
    }

    public synchronized void clear() {
        strokes.clear();
    }
}
