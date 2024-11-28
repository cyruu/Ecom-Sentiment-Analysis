import wordninja

def segment_sentence(input_string):
    """
    Segments a sentence without spaces into properly spaced words using wordninja.

    Args:
        input_string (str): The input string without spaces.

    Returns:
        str: The sentence with words separated by spaces.
    """
    # Use wordninja to split the string
    return " ".join(wordninja.split(input_string))

# Example usage
input_string = "cyrusisgay"
output = segment_sentence(input_string)
print("Input:", input_string)
print("Output:", output)
