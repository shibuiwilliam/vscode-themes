//! Tokenizer — exercises lifetimes, macros, traits, pattern matching.
use std::collections::HashMap;
use std::fmt;

#[derive(Debug, Clone, PartialEq)]
pub enum Token<'a> {
    Ident(&'a str),
    Number(f64),
    Plus,
    Eof,
}

pub trait Lexer {
    fn next_token(&mut self) -> Option<Token<'_>>;
}

pub struct Scanner<'a> {
    src: &'a str,
    pos: usize,
}

impl<'a> Scanner<'a> {
    const LIMIT: usize = 1_024;

    pub fn new(src: &'a str) -> Self {
        Self { src, pos: 0 }
    }
}

impl<'a> Lexer for Scanner<'a> {
    fn next_token(&mut self) -> Option<Token<'a>> {
        let rest = &self.src[self.pos..];
        match rest.chars().next()? {
            '+' => { self.pos += 1; Some(Token::Plus) }
            c if c.is_ascii_digit() => Some(Token::Number(c.to_digit(10)? as f64)),
            _ => None,
        }
    }
}

impl fmt::Display for Token<'_> {
    fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {
        write!(f, "{:?}", self)
    }
}

fn main() {
    let mut counts: HashMap<String, u32> = HashMap::new();
    *counts.entry("plus".to_string()).or_insert(0) += 1;
    println!("{counts:?} {}", Scanner::LIMIT);
}
