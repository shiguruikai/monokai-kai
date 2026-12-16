{-# LANGUAGE DerivingStrategies #-}
{-# LANGUAGE LambdaCase #-}

{-
  Block comment: https://example.com/docs
-}

-- |
-- Module      : Main
-- Description : Sample module for __Monokai Kai__ with /italic/ and @code@ text.
--
-- See <https://example.com>.
module Main (main, Status (..), Printable (..)) where

import Data.Char (toUpper)
import Data.List (intercalate)
import qualified Data.Map.Strict as Map
import Data.Maybe (mapMaybe)

maxCount :: Int
maxCount = 0xff

-- | Status of a 'User'.
data Status
  = Active
  | Legacy -- ^ Use 'Active' instead.
  deriving stock (Eq, Show, Enum, Bounded)

-- | A type that can format a value.
class Printable a where
  -- | Formats a value.
  render ::
    -- | The value to format.
    a ->
    -- | The formatted text.
    String
  render _ = "value"

-- | An immutable user record.
data User = User
  { userId :: !Int
  , userName :: String
  , userStatus :: Maybe Status
  }
  deriving stock (Eq, Show)

newtype Example a = Example {runExample :: a -> String}

type Users = Map.Map Int User

instance Printable User where
  render User {userId = n, userName = name} = name ++ "#" ++ show n

instance (Printable a) => Printable [a] where
  render = intercalate ", " . map render

{-# DEPRECATED legacyRender "Use 'render' instead." #-}
legacyRender :: (Printable a, Show b) => a -> b -> String
legacyRender value extra = render value <> ": " <> show extra

describe :: Status -> String
describe = \case
  Active -> "active"
  Legacy -> "legacy"

infixl 1 |>

(|>) :: a -> (a -> b) -> b
x |> f = f x

-- | Looks up users by ID.
findUsers :: Users -> [Int] -> Either String [User]
findUsers users ids
  | null found = Left "no users"
  | otherwise = Right found
  where
    found = mapMaybe (`Map.lookup` users) ids

main :: IO ()
main = do
  -- Line comment: https://example.com
  let user = User {userId = 1, userName = "Kai", userStatus = Just Active}
      users = Map.fromList [(n, user {userId = n}) | n <- [1 .. 3], odd n]
      label = if take 1 "1.2.3" == "1" then 'v' else '\n'
  case findUsers users [1, 2, 3] of
    Left message -> putStrLn message
    Right found -> putStrLn (runExample (Example render) found)
  total <- pure $ sum (Map.keys users)
  print (total, label, 1.5e-3 :: Double, maxCount, True, minBound :: Status)
  map toUpper "line\tbreak\n" |> putStr
  pure ()
